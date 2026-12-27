import "server-only";
import { isPaid, type Plan } from "@/config/site";
import { createAdminClient } from "@/lib/supabase/admin";
import { loadLearner } from "@/lib/tutor/learner";
import { applyObservation, normalizeTopic, type Signal, type TopicRow } from "@/lib/tutor/learner-model";
import { recordMistakes } from "@/lib/tutor/mistakes";
import { examById, type ExamConfig } from "./exams";
import { generatePaper } from "./generate";
import { aggregate, markObjective, wrongItems, type ExamResult, type ItemResult } from "./mark";
import { markWritten } from "./mark-written";
import { Paper, type Answers, type Question } from "./paper";

/**
 * Practice-paper attempts (table exam_attempts, migration 0023). The paper with its answer key
 * is written here with the service role and only leaves the server through clientPaper() until
 * the attempt is submitted.
 */

/** New papers per rolling 24 hours. Each costs one model call to write and one to mark. */
export const PAPERS_PER_DAY = { free: 3, paid: 20 } as const;
/** Late submissions within this many seconds of the limit count as on time (network, auto-submit). */
const GRACE_S = 60;

export class ExamError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

export type AttemptRow = {
  id: string;
  exam: string;
  created_at: string;
  started_at: string;
  submitted_at: string | null;
  time_limit_s: number;
  paper: Paper;
  answers: Answers | null;
  result: ExamResult | null;
  score: number | null;
  grade: string | null;
};

type Admin = ReturnType<typeof createAdminClient>;

export async function papersToday(admin: Admin, userId: string): Promise<number> {
  const since = new Date(Date.now() - 86_400_000).toISOString();
  const { count } = await admin
    .from("exam_attempts")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .gte("created_at", since);
  return count ?? 0;
}

export const dailyLimit = (plan: Plan | null | undefined) =>
  isPaid(plan) ? PAPERS_PER_DAY.paid : PAPERS_PER_DAY.free;

/** Writes a new paper for the learner and starts the clock. Returns the attempt id. */
export async function createAttempt(
  userId: string,
  plan: Plan | null | undefined,
  examId: string,
): Promise<string> {
  const exam = examById(examId);
  if (!exam) throw new ExamError("Unknown exam.", 404);
  const admin = createAdminClient();
  if ((await papersToday(admin, userId)) >= dailyLimit(plan))
    throw new ExamError(
      isPaid(plan)
        ? "You've reached today's practice-paper limit. Try again tomorrow."
        : `Free accounts get ${PAPERS_PER_DAY.free} practice papers a day. Come back tomorrow, or upgrade for more.`,
      429,
    );
  const [rows, theta] = await Promise.all([
    loadLearner(admin, userId, 80).then((r) => r.filter((t) => t.subject === exam.subject)),
    admin
      .from("profiles")
      .select("placement_theta")
      .eq("id", userId)
      .maybeSingle()
      .then(({ data }) => (typeof data?.placement_theta === "number" ? data.placement_theta : null)),
  ]);
  const paper = await generatePaper(exam, { rows, theta });
  const now = new Date().toISOString();
  const { data, error } = await admin
    .from("exam_attempts")
    .insert({ user_id: userId, exam: exam.id, started_at: now, time_limit_s: exam.minutes * 60, paper })
    .select("id")
    .single();
  if (error) throw error;
  return data.id as string;
}

export async function getAttempt(userId: string, id: string): Promise<AttemptRow | null> {
  const admin = createAdminClient();
  const { data } = await admin
    .from("exam_attempts")
    .select("id,exam,created_at,started_at,submitted_at,time_limit_s,paper,answers,result,score,grade")
    .eq("id", id)
    .eq("user_id", userId)
    .maybeSingle();
  if (!data) return null;
  const paper = Paper.safeParse(data.paper);
  return paper.success ? ({ ...data, paper: paper.data } as AttemptRow) : null;
}

export async function listAttempts(userId: string, limit = 20) {
  const admin = createAdminClient();
  const { data } = await admin
    .from("exam_attempts")
    .select("id,exam,created_at,submitted_at,score,grade")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);
  return (data ?? []) as Pick<
    AttemptRow,
    "id" | "exam" | "created_at" | "submitted_at" | "score" | "grade"
  >[];
}

/** Marks a paper, saves the result, and feeds wrong answers to the mistake notebook and learner model. */
export async function submitAttempt(userId: string, id: string, answers: Answers): Promise<ExamResult> {
  const attempt = await getAttempt(userId, id);
  if (!attempt) throw new ExamError("Paper not found.", 404);
  if (attempt.submitted_at && attempt.result) return attempt.result;
  const exam = examById(attempt.exam);
  if (!exam) throw new ExamError("Unknown exam.", 404);
  const ids = new Set(attempt.paper.questions.map((q) => q.id));
  const clean: Answers = Object.fromEntries(Object.entries(answers).filter(([k]) => ids.has(k)));
  const late = Date.now() > new Date(attempt.started_at).getTime() + (attempt.time_limit_s + GRACE_S) * 1000;

  const objective = new Map<string, ItemResult>();
  for (const q of attempt.paper.questions) {
    const r = markObjective(q, clean[q.id]);
    if (r) objective.set(q.id, r);
  }
  const written = attempt.paper.questions.filter(
    (q): q is Extract<Question, { kind: "written" }> => q.kind === "written",
  );
  const w = await markWritten(written, clean);
  const writtenById = new Map(w.items.map((i) => [i.id, i]));
  const items = attempt.paper.questions.map((q) => objective.get(q.id) ?? writtenById.get(q.id)!);
  const result = aggregate(attempt.paper, items, exam.scale, {
    late,
    writtenMarker: written.length ? w.marker : "none",
  });

  const admin = createAdminClient();
  const { data: saved, error } = await admin
    .from("exam_attempts")
    .update({
      submitted_at: new Date().toISOString(),
      answers: clean,
      result,
      score: result.pct,
      grade: result.grade,
    })
    .eq("id", id)
    .eq("user_id", userId)
    .is("submitted_at", null)
    .select("id");
  if (error) throw error;
  // Submitted twice at once (auto-submit + click): only the first one records side effects.
  if (!saved?.length) return (await getAttempt(userId, id))?.result ?? result;

  await Promise.all([
    recordExamMistakes(userId, exam, attempt.paper, result),
    nudgeLearner(userId, exam, result),
  ]);
  return result;
}

async function recordExamMistakes(userId: string, exam: ExamConfig, paper: Paper, result: ExamResult) {
  const stems = new Map(paper.questions.map((q) => [q.id, q.stem]));
  await recordMistakes(
    userId,
    wrongItems(result).map((i) => ({
      subject: exam.subject,
      topic: normalizeTopic(i.topic),
      question: stems.get(i.id) ?? "",
      wrong: i.yours === "No answer" || i.yours === "I don't know" ? null : i.yours,
      correct: `${i.correct}. ${i.method}`,
      source: "exam" as const,
      chatId: null,
    })),
  );
}

/** One learner-model observation per topic on the paper, from that topic's score. */
async function nudgeLearner(userId: string, exam: ExamConfig, result: ExamResult) {
  try {
    const admin = createAdminClient();
    const existing = new Map(
      (await loadLearner(admin, userId, 200)).map((r) => [`${r.subject}:${r.topic}`, r]),
    );
    const rows: TopicRow[] = result.byTopic.map((t) => {
      const topic = normalizeTopic(t.topic);
      const signal: Signal = t.pct >= 85 ? "mastered" : t.pct >= 50 ? "progressing" : "struggled";
      return applyObservation(existing.get(`${exam.subject}:${topic}`) ?? null, {
        subject: exam.subject,
        topic,
        signal,
        mistake: null,
      });
    });
    if (!rows.length) return;
    const { error } = await admin.from("learner_topics").upsert(
      rows.map((r) => ({ ...r, user_id: userId })),
      { onConflict: "user_id,subject,topic" },
    );
    if (error) throw error;
  } catch (e) {
    console.error("exam learner:", e instanceof Error ? e.message : e);
  }
}
