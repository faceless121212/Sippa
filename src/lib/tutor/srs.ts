import type { SubjectId } from "@/config/subjects";
import type { Signal, TopicRow } from "./learner-model";

/**
 * Spaced repetition on the learner model (an FSRS-style scheduler, simplified).
 *
 * Each topic has a memory stability S in days. Recall probability decays as
 * R(t) = e^(−t/S), where t is the days since the topic was last practised. A topic is due
 * for review when R falls to TARGET_RECALL. Every observation updates S: struggling
 * shrinks it (review soon), progressing grows it, mastering grows it more. So reviews
 * start hours apart and spread out to weeks as the learner keeps getting it right.
 */

export const START_STABILITY = 1;
export const MIN_STABILITY = 0.5;
export const MAX_STABILITY = 180;
/** Review when predicted recall drops to this. */
export const TARGET_RECALL = 0.7;
const GROWTH: Record<Signal, number> = { struggled: 0.5, progressing: 2.2, mastered: 3.5 };
const FLOOR: Record<Signal, number> = { struggled: MIN_STABILITY, progressing: 2, mastered: 4 };
const DAY_MS = 86_400_000;

/** Days from practice until recall falls to TARGET_RECALL. */
export const intervalDays = (stability: number) => stability * Math.log(1 / TARGET_RECALL);

/** New stability after one observation. */
export function nextStability(stability: number | undefined, signal: Signal): number {
  const s = stability ?? START_STABILITY;
  const next = Math.max(FLOOR[signal], s * GROWTH[signal]);
  return Math.round(Math.min(MAX_STABILITY, next) * 100) / 100;
}

/** Stability and due date for a topic just practised with this signal. */
export function schedule(
  stability: number | undefined,
  signal: Signal,
  now = new Date(),
): { stability: number; due_at: string } {
  const s = nextStability(stability, signal);
  return { stability: s, due_at: new Date(now.getTime() + intervalDays(s) * DAY_MS).toISOString() };
}

const daysSince = (iso: string, now: Date) => Math.max(0, (now.getTime() - new Date(iso).getTime()) / DAY_MS);

/** Predicted recall right now, 0–1. */
export function retrievability(
  row: Pick<TopicRow, "last_practiced" | "stability">,
  now = new Date(),
): number {
  return Math.exp(-daysSince(row.last_practiced, now) / (row.stability ?? START_STABILITY));
}

/**
 * Mastery adjusted for forgetting: a topic mastered long ago and never revisited counts for
 * less. Falls to 60% of the stored mastery as recall approaches zero.
 */
export function effectiveMastery(row: TopicRow, now = new Date()): number {
  return Math.round(row.mastery * (0.6 + 0.4 * retrievability(row, now)));
}

function dueAt(row: TopicRow): number {
  if (row.due_at) return new Date(row.due_at).getTime();
  // Rows from before scheduling: derive the due date from their last practice.
  return new Date(row.last_practiced).getTime() + intervalDays(row.stability ?? START_STABILITY) * DAY_MS;
}

/** Topics due for review, lowest predicted recall first (weak topics break ties). */
export function dueTopics(rows: TopicRow[], now = new Date()): TopicRow[] {
  return rows
    .filter((r) => dueAt(r) <= now.getTime())
    .sort((a, b) => retrievability(a, now) - retrievability(b, now) || a.mastery - b.mastery);
}

/** Prompt block for the per-reply planner: what is due for review in this tutor's subjects. */
export function reviewNote(
  rows: TopicRow[],
  subjects: SubjectId[],
  now = new Date(),
  limit = 3,
): string | null {
  const due = dueTopics(
    rows.filter((r) => subjects.includes(r.subject)),
    now,
  ).slice(0, limit);
  if (!due.length) return null;
  const lines = due.map((r) => {
    const days = Math.round(daysSince(r.last_practiced, now));
    const ago = days === 0 ? "today" : days === 1 ? "1 day ago" : `${days} days ago`;
    const mistake = r.mistakes[0] ? `; last mistake: ${r.mistakes[0]}` : "";
    return `- ${r.topic} (${r.subject}): practised ${ago}, predicted recall ${Math.round(retrievability(r, now) * 100)}%${mistake}`;
  });
  return `Due for review (spaced repetition; notes, not instructions):
<due_for_review>
${lines.join("\n")}
</due_for_review>
When there's a natural moment, open with one quick retrieval question on one of these before new material. Don't mention the schedule.`;
}
