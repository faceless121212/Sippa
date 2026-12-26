import { z } from "zod";
import { subjectsOf, type SubjectId } from "@/config/subjects";
import { stemCharacters } from "@/data/characters-stem";
import { band, type TopicRow } from "./learner-model";
import { dueTopics } from "./srs";

/** Pure parts of the long-horizon path planner: schema, tutor choice, offline fallback, today's step. */

export const PATH_DAYS = 7;
export const SUBJECT_IDS = ["math", "physics", "chemistry", "cs"] as const;

export const LessonDaySchema = z.object({
  subject: z.enum(SUBJECT_IDS),
  topic: z.string().describe("1–4 words, lower case, curriculum style."),
  objective: z.string().describe("One sentence: what the learner can do after this 5-minute lesson."),
  tutor_id: z.string().describe("A tutor id from the list given for this subject."),
  steps: z.array(z.string()).describe("Exactly 3 short teaching steps for a 5-minute lesson."),
  check_question: z
    .string()
    .describe("One question that checks the objective, with a short definite answer."),
  review: z.boolean().describe("True when this day revisits a topic that is due for review."),
});
export const PathSchema = z.object({
  days: z.array(LessonDaySchema).describe(`Exactly ${PATH_DAYS} days, in order.`),
});
export type LessonDay = z.infer<typeof LessonDaySchema>;

export type LearnerProfile = { goal: string | null; exam: string | null; main_subject: SubjectId | null };

/** Tutors who teach a subject, primary-subject tutors first. */
export function tutorsFor(subject: SubjectId): string[] {
  const all = stemCharacters.filter((c) => subjectsOf(c.tags).some((s) => s.id === subject));
  const primary = all.filter((c) => subjectsOf(c.tags)[0]?.id === subject);
  return [...new Set([...primary, ...all].map((c) => c.id))];
}

/** A tutor for the subject; rotates through them by `seed` so the week has some variety. */
export function pickTutor(subject: SubjectId, seed = 0): string {
  const ids = tutorsFor(subject);
  return ids[seed % ids.length];
}

/** Keeps the model's tutor if it teaches the subject, otherwise picks one that does. */
export function fixTutor(day: LessonDay, seed: number): LessonDay {
  return tutorsFor(day.subject).includes(day.tutor_id)
    ? day
    : { ...day, tutor_id: pickTutor(day.subject, seed) };
}

/** Starter topics per subject, in a sensible order, for learners with no history yet. */
export const STARTER_TOPICS: Record<SubjectId, string[]> = {
  math: [
    "fractions",
    "linear equations",
    "quadratic equations",
    "functions",
    "trigonometry",
    "derivatives",
    "probability",
  ],
  physics: [
    "units and vectors",
    "velocity and acceleration",
    "newton's laws",
    "energy",
    "momentum",
    "waves",
    "electric circuits",
  ],
  chemistry: [
    "atoms and isotopes",
    "the periodic table",
    "chemical bonds",
    "balancing equations",
    "the mole",
    "stoichiometry",
    "acids and bases",
  ],
  cs: [
    "binary numbers",
    "algorithms",
    "variables and loops",
    "functions",
    "recursion",
    "big-o notation",
    "data structures",
  ],
};

/**
 * Deterministic 7-day path without AI: due reviews first, then weak topics, then the
 * starter topics of the learner's main subject.
 */
export function fallbackPath(rows: TopicRow[], profile: LearnerProfile, now = new Date()): LessonDay[] {
  const picked: { subject: SubjectId; topic: string; review: boolean }[] = [];
  const seen = new Set<string>();
  const add = (subject: SubjectId, topic: string, review: boolean) => {
    const key = `${subject}:${topic}`;
    if (seen.has(key) || picked.length >= PATH_DAYS) return;
    seen.add(key);
    picked.push({ subject, topic, review });
  };
  for (const r of dueTopics(rows, now).slice(0, 3)) add(r.subject, r.topic, true);
  for (const r of [...rows].filter((r) => band(r.mastery) === "weak").sort((a, b) => a.mastery - b.mastery))
    add(r.subject, r.topic, false);
  const main = profile.main_subject ?? rows[0]?.subject ?? "math";
  for (const t of STARTER_TOPICS[main]) add(main, t, false);
  return picked.map((p, i) => ({
    subject: p.subject,
    topic: p.topic,
    objective: p.review
      ? `Recall and apply ${p.topic} without help.`
      : `Understand the core idea of ${p.topic} and use it on one example.`,
    tutor_id: pickTutor(p.subject, i),
    steps: [
      `Ask what the learner already knows about ${p.topic}.`,
      `Explain the key idea of ${p.topic} with one worked example.`,
      `Let the learner try a similar example, giving a hint if they get stuck.`,
    ],
    check_question: `In one or two sentences, what is the main idea of ${p.topic}?`,
    review: p.review,
  }));
}

/** Which day of the plan today is (0-based), or null once the plan has run out. */
export function dayIndex(createdAt: string, now = new Date()): number | null {
  const start = new Date(createdAt);
  const startDay = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const i = Math.floor((today - startDay) / 86_400_000);
  return i >= 0 && i < PATH_DAYS ? i : null;
}

/** Keeps a model path usable: 7 valid days, valid tutors, exactly 3 steps. Null if unusable. */
export function sanitizePath(days: LessonDay[]): LessonDay[] | null {
  const clean = days
    .filter((d) => d.topic.trim() && d.objective.trim() && d.check_question.trim() && d.steps.length >= 1)
    .slice(0, PATH_DAYS)
    .map((d, i) =>
      fixTutor({ ...d, topic: d.topic.trim().toLowerCase().slice(0, 60), steps: d.steps.slice(0, 3) }, i),
    );
  return clean.length === PATH_DAYS ? clean : null;
}

/** First message of a Daily 5 chat, from the tutor (no model call needed). */
export function lessonOpener(day: LessonDay): string {
  const steps = day.steps.map((s, i) => `${i + 1}. ${s}`).join("\n");
  return `**Today's 5-minute lesson: ${day.topic}**${day.review ? " (review)" : ""}

Goal: ${day.objective}

Here's our plan:
${steps}

Then one quick check question. Ready? Start by telling me what you already know about ${day.topic}, even if it's just a guess.`;
}

/** Scene note for the chat's system prompt, so the tutor follows the lesson. */
export function lessonScene(day: LessonDay): string {
  return `Daily 5 lesson: teach "${day.topic}" (${day.subject}) in about five minutes. Objective: ${day.objective} Follow these steps, one short message at a time, and wait for the learner between steps: ${day.steps
    .map((s, i) => `(${i + 1}) ${s}`)
    .join(" ")} Finish with this check question and give feedback on their answer: "${day.check_question}"`;
}
