import { predictGrade, type GradeScale } from "./exams";
import {
  closeEnough,
  parseNumber,
  totalMarks,
  type Answer,
  type Answers,
  type Paper,
  type Question,
} from "./paper";

/**
 * Marking for practice papers. Pure: MCQ and numeric answers are marked here exactly; written
 * answers get marks from the AI marker (mark-written.ts) or, when it's off, from the mark
 * scheme's keywords via markWrittenByKeywords.
 */

export type ItemResult = {
  id: string;
  topic: string;
  kind: Question["kind"];
  awarded: number;
  max: number;
  /** What the student answered, as text. */
  yours: string;
  /** The correct answer, as text. */
  correct: string;
  method: string;
  feedback: string | null;
};

export type ExamResult = {
  marks: number;
  max: number;
  pct: number;
  grade: string;
  byTopic: { topic: string; marks: number; max: number; pct: number }[];
  items: ItemResult[];
  /** Submitted after the time limit (plus grace). Still marked. */
  late: boolean;
  /** How written answers were marked. */
  writtenMarker: "ai" | "keywords" | "none";
};

export function answerText(q: Question, a: Answer | undefined): string {
  if (!a || a.dontKnow) return "I don't know";
  if (q.kind === "mcq") return a.choice === undefined ? "No answer" : q.choices[a.choice];
  return a.text?.trim() || "No answer";
}

const correctText = (q: Question): string =>
  q.kind === "mcq"
    ? q.choices[q.answer]
    : q.kind === "numeric"
      ? q.display
      : q.scheme.map((s) => s.point).join("; ");

function item(
  q: Question,
  a: Answer | undefined,
  awarded: number,
  feedback: string | null = null,
): ItemResult {
  return {
    id: q.id,
    topic: q.topic,
    kind: q.kind,
    awarded: Math.max(0, Math.min(q.marks, Math.round(awarded))),
    max: q.marks,
    yours: answerText(q, a),
    correct: correctText(q),
    method: q.method,
    feedback,
  };
}

/** MCQ: right choice or nothing. Numeric: full marks within tolerance, else 0. Null for written. */
export function markObjective(q: Question, a: Answer | undefined): ItemResult | null {
  if (q.kind === "written") return null;
  if (!a || a.dontKnow) return item(q, a, 0);
  if (q.kind === "mcq") return item(q, a, a.choice === q.answer ? 1 : 0);
  const got = a.text ? parseNumber(a.text) : null;
  const ok = got !== null && closeEnough(got, q.value, q.tolerance);
  return item(
    q,
    a,
    ok ? q.marks : 0,
    ok || got !== null ? null : "We couldn't find a number in your answer.",
  );
}

/** Offline marker for written answers: a scheme point scores when one of its keywords appears. */
export function markWrittenByKeywords(
  q: Extract<Question, { kind: "written" }>,
  a: Answer | undefined,
): ItemResult {
  const text = (a && !a.dontKnow ? (a.text ?? "") : "").toLowerCase();
  const awarded =
    text.length < 3
      ? 0
      : q.scheme.reduce(
          (n, s) => n + (s.keywords.some((k) => text.includes(k.toLowerCase())) ? s.marks : 0),
          0,
        );
  return item(q, a, awarded, "Marked automatically against the mark scheme's key points.");
}

/** Wraps marks from the AI marker (per scheme point) into an ItemResult, clamped to the scheme. */
export function writtenFromAwards(
  q: Extract<Question, { kind: "written" }>,
  a: Answer | undefined,
  perPoint: number[],
  feedback: string | null,
): ItemResult {
  if (!a || a.dontKnow || !(a.text ?? "").trim()) return item(q, a, 0);
  const awarded = q.scheme.reduce(
    (n, s, i) => n + Math.max(0, Math.min(s.marks, Math.round(perPoint[i] ?? 0))),
    0,
  );
  return item(q, a, awarded, feedback);
}

export function aggregate(
  paper: Paper,
  items: ItemResult[],
  scale: GradeScale,
  opts: { late?: boolean; writtenMarker?: ExamResult["writtenMarker"] } = {},
): ExamResult {
  const max = totalMarks(paper);
  const marks = items.reduce((n, i) => n + i.awarded, 0);
  const pct = max ? Math.round((marks / max) * 100) : 0;
  const topics = new Map<string, { marks: number; max: number }>();
  for (const i of items) {
    const t = topics.get(i.topic) ?? { marks: 0, max: 0 };
    t.marks += i.awarded;
    t.max += i.max;
    topics.set(i.topic, t);
  }
  return {
    marks,
    max,
    pct,
    grade: predictGrade(scale, pct),
    byTopic: [...topics].map(([topic, t]) => ({
      topic,
      ...t,
      pct: t.max ? Math.round((t.marks / t.max) * 100) : 0,
    })),
    items,
    late: opts.late ?? false,
    writtenMarker: opts.writtenMarker ?? "none",
  };
}

/** Questions answered wrong or partly wrong (for the mistake notebook). */
export const wrongItems = (r: ExamResult) => r.items.filter((i) => i.awarded < i.max);

/** Marks everything that can be marked without AI, written answers by keywords. */
export function markOffline(paper: Paper, answers: Answers, scale: GradeScale, late = false): ExamResult {
  const items = paper.questions.map(
    (q) =>
      markObjective(q, answers[q.id]) ??
      markWrittenByKeywords(q as Extract<Question, { kind: "written" }>, answers[q.id]),
  );
  const hasWritten = paper.questions.some((q) => q.kind === "written");
  return aggregate(paper, items, scale, { late, writtenMarker: hasWritten ? "keywords" : "none" });
}
