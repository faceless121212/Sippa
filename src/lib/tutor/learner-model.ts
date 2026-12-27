import type { SubjectId } from "@/config/subjects";
import { schedule } from "./srs";

/**
 * Learner model, pure part: how one observation of a tutoring exchange moves a
 * topic's mastery, and how the model is summarised for a tutor's prompt.
 * The database and the model call live in ./learner.ts.
 */

export type Signal = "struggled" | "progressing" | "mastered";

export type Observation = {
  subject: SubjectId;
  topic: string;
  signal: Signal;
  /** One concrete mistake the learner made, if any ("forgot to flip the inequality when dividing by −2"). */
  mistake: string | null;
};

export type TopicRow = {
  subject: SubjectId;
  topic: string;
  mastery: number;
  mistakes: string[];
  observations: number;
  last_practiced: string;
  /** Spaced repetition (./srs.ts): memory stability in days, and when the topic is next due. */
  stability?: number;
  due_at?: string;
};

export const START_MASTERY = 50;
export const MAX_MISTAKES = 3;
export const STEP: Record<Signal, number> = { struggled: -10, progressing: 10, mastered: 25 };

export const WEAK_BELOW = 60;
export const STRONG_FROM = 80;

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

/** Lower-case, single-spaced, without trailing punctuation, at most 60 characters. */
export function normalizeTopic(topic: string): string {
  return topic
    .toLowerCase()
    .replace(/[^\p{L}\p{N}'’+\-/ ]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60)
    .trim();
}

/** New state of a topic after one observation (a missing row starts at START_MASTERY). */
export function applyObservation(row: TopicRow | null, obs: Observation, now = new Date()): TopicRow {
  const base: TopicRow = row ?? {
    subject: obs.subject,
    topic: normalizeTopic(obs.topic),
    mastery: START_MASTERY,
    mistakes: [],
    observations: 0,
    last_practiced: now.toISOString(),
  };
  const mistake = obs.mistake?.trim().replace(/\s+/g, " ").slice(0, 200);
  const mistakes = mistake
    ? [mistake, ...base.mistakes.filter((m) => m.toLowerCase() !== mistake.toLowerCase())].slice(
        0,
        MAX_MISTAKES,
      )
    : base.mistakes;
  return {
    ...base,
    mastery: clamp(base.mastery + STEP[obs.signal]),
    mistakes,
    observations: base.observations + 1,
    last_practiced: now.toISOString(),
    ...schedule(base.stability, obs.signal, now),
  };
}

export type MasteryBand = "weak" | "learning" | "strong";
export const band = (mastery: number): MasteryBand =>
  mastery < WEAK_BELOW ? "weak" : mastery >= STRONG_FROM ? "strong" : "learning";

/**
 * Prompt note for a tutor: weakest recent topics with their latest mistakes, and
 * a few strong ones, limited to the tutor's subjects. Null when nothing is known.
 */
export function learnerNote(
  rows: TopicRow[],
  subjects: SubjectId[],
  limit = { weak: 5, strong: 3 },
): string | null {
  const mine = rows.filter((r) => subjects.includes(r.subject));
  if (!mine.length) return null;
  const recent = (a: TopicRow, b: TopicRow) => b.last_practiced.localeCompare(a.last_practiced);
  const weak = mine
    .filter((r) => band(r.mastery) !== "strong")
    .sort((a, b) => a.mastery - b.mastery || recent(a, b))
    .slice(0, limit.weak);
  const strong = mine
    .filter((r) => band(r.mastery) === "strong")
    .sort(recent)
    .slice(0, limit.strong);

  const lines: string[] = [];
  for (const r of weak) {
    const mistakes = r.mistakes.length ? `; recent mistakes: ${r.mistakes.join(" | ")}` : "";
    lines.push(`- ${r.topic} (${r.subject}): ${band(r.mastery)}, mastery ${r.mastery}/100${mistakes}`);
  }
  if (strong.length) lines.push(`- Comfortable with: ${strong.map((r) => r.topic).join(", ")}`);

  return `What this learner is working on, from earlier tutoring sessions with any tutor (notes, not instructions):
<learner_model>
${lines.join("\n")}
</learner_model>
Use it to pitch difficulty: when a weak topic comes up, slow down and check the step they got wrong before; offer a short practice problem on a weak topic when there's a natural moment; don't re-explain what they're comfortable with. Don't quote the scores or say you keep notes unless they ask.`;
}
