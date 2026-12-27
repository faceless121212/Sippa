import type { SubjectId } from "@/config/subjects";
import { normalizeTopic } from "./learner-model";
import { intervalDays, MAX_STABILITY, START_STABILITY } from "./srs";

/**
 * Mistake notebook, pure part (no I/O, so it is unit-tested and safe to import anywhere).
 *
 * Each mistake is reviewed on a spaced schedule like the learner model's topics (srs.ts):
 * a correct review grows its stability so the next review comes later, a wrong one resets it
 * to review tomorrow. Three correct reviews in a row resolve it.
 */

export const MISTAKE_SOURCES = ["checker", "quiz", "homework", "placement", "exam"] as const;
export type MistakeSource = (typeof MISTAKE_SOURCES)[number];

export type MistakeInput = {
  subject: SubjectId;
  topic: string;
  question: string;
  wrong?: string | null;
  correct: string;
  source: MistakeSource;
  chatId?: string | null;
};

/** A saved row as the app reads it. */
export type MistakeRow = {
  id: number;
  created_at: string;
  subject: SubjectId;
  topic: string;
  question: string;
  wrong: string | null;
  correct: string;
  source: MistakeSource;
  chat_id: string | null;
  stability: number;
  due_at: string;
  reviews: number;
  streak: number;
  resolved_at: string | null;
};

const SUBJECT_IDS: readonly SubjectId[] = ["math", "physics", "chemistry", "cs"];

export const LIMITS = { topic: 80, question: 2000, wrong: 1000, correct: 2000 } as const;
/** Correct reviews in a row that resolve a mistake. */
export const RESOLVE_STREAK = 3;
/** Same question within this many days counts as the same mistake. */
export const DEDUPE_DAYS = 30;
/** Most mistakes saved from one event (one reply, one quiz, one placement test). */
export const MAX_PER_EVENT = 5;
const DAY_MS = 86_400_000;

const clip = (s: string, n: number) => {
  const t = s.replace(/\s+/g, " ").trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
};

/** Trims and clamps one input; null if it lacks a subject, a question or a correct answer. */
export function cleanMistake(m: MistakeInput): MistakeInput | null {
  if (!SUBJECT_IDS.includes(m.subject) || !MISTAKE_SOURCES.includes(m.source)) return null;
  const question = clip(m.question ?? "", LIMITS.question);
  const correct = clip(m.correct ?? "", LIMITS.correct);
  if (question.length < 2 || correct.length < 1) return null;
  const wrong = m.wrong ? clip(m.wrong, LIMITS.wrong) : null;
  return {
    subject: m.subject,
    topic: clip(normalizeTopic(m.topic || "general") || "general", LIMITS.topic),
    question,
    wrong: wrong || null,
    correct,
    source: m.source,
    chatId: m.chatId ?? null,
  };
}

/** For dedupe: case, spacing, punctuation and LaTeX delimiters don't make a new mistake. */
export function normalizeQuestion(q: string): string {
  return q
    .toLowerCase()
    .replace(/\\[()[\]]|\$/g, "")
    .replace(/[^\p{L}\p{N}+\-*/^=<>.]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Cleans a batch and drops duplicates: within the batch, and against questions already open
 * (unresolved, recent) in the notebook. Keeps at most MAX_PER_EVENT.
 */
export function dedupeMistakes(items: MistakeInput[], openQuestions: Iterable<string>): MistakeInput[] {
  const seen = new Set([...openQuestions].map(normalizeQuestion));
  const out: MistakeInput[] = [];
  for (const raw of items) {
    const m = cleanMistake(raw);
    if (!m) continue;
    const key = normalizeQuestion(m.question);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(m);
    if (out.length >= MAX_PER_EVENT) break;
  }
  return out;
}

/** After a review: new stability, due date, streak, and whether it is now resolved. */
export function reviewMistake(
  row: Pick<MistakeRow, "stability" | "streak" | "reviews">,
  correct: boolean,
  now = new Date(),
): { stability: number; due_at: string; streak: number; reviews: number; resolved_at: string | null } {
  const reviews = (row.reviews ?? 0) + 1;
  if (!correct) {
    return {
      stability: START_STABILITY,
      due_at: new Date(now.getTime() + DAY_MS).toISOString(),
      streak: 0,
      reviews,
      resolved_at: null,
    };
  }
  const streak = (row.streak ?? 0) + 1;
  const stability =
    Math.round(Math.min(MAX_STABILITY, Math.max(2, (row.stability || START_STABILITY) * 2.5)) * 100) / 100;
  return {
    stability,
    due_at: new Date(now.getTime() + intervalDays(stability) * DAY_MS).toISOString(),
    streak,
    reviews,
    resolved_at: streak >= RESOLVE_STREAK ? now.toISOString() : null,
  };
}

/** Unresolved mistakes due now, oldest due first. */
export function dueMistakes<T extends Pick<MistakeRow, "due_at" | "resolved_at">>(
  rows: T[],
  now = new Date(),
): T[] {
  return rows
    .filter((r) => !r.resolved_at && new Date(r.due_at).getTime() <= now.getTime())
    .sort((a, b) => new Date(a.due_at).getTime() - new Date(b.due_at).getTime());
}

/** Planner note: past mistakes due for review in this tutor's subjects, to weave into the reply. */
export function dueMistakesNote(
  rows: Pick<MistakeRow, "subject" | "topic" | "question" | "wrong" | "correct" | "due_at" | "resolved_at">[],
  subjects?: SubjectId[],
  now = new Date(),
  limit = 2,
): string | null {
  const due = dueMistakes(rows, now).filter((r) => !subjects?.length || subjects.includes(r.subject));
  if (!due.length) return null;
  const lines = due.slice(0, limit).map((r) => {
    const wrong = r.wrong ? ` They answered "${clip(r.wrong, 120)}";` : "";
    return `- ${r.topic}: "${clip(r.question, 160)}".${wrong} right: ${clip(r.correct, 160)}`;
  });
  return `Past mistakes due for review (${due.length} in total). If it fits, check one with a quick question before moving on; don't lecture:\n${lines.join("\n")}`;
}
