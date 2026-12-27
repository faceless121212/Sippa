import type { SubjectId } from "@/config/subjects";
import { normalizeTopic, START_MASTERY } from "@/lib/tutor/learner-model";

/**
 * Adaptive placement test with item response theory (2-parameter logistic model).
 *
 *   P(correct | θ) = 1 / (1 + e^(−a(θ − b)))
 *
 * θ is the learner's ability (≈ standard normal across learners), b an item's difficulty on the
 * same scale, a how sharply it separates learners just below b from those just above. The
 * ability estimate is EAP: the posterior mean over a grid, with a N(0, 1) prior. The next item is
 * the unseen one with the most Fisher information at the current θ, so every question is pitched
 * at the learner's level. Pure functions: the server keeps the answer key and scores.
 */

export type PlacementItem = {
  id: string;
  subject: SubjectId;
  topic: string;
  /** Question text; may use \( \) and \[ \] LaTeX. */
  stem: string;
  options: string[];
  /** 0-based index of the correct option. */
  answer: number;
  /** Discrimination, 0.8–2.0. */
  a: number;
  /** Difficulty, −2.5 (easy) to +2.5 (hard). */
  b: number;
};

/** What the client may see: no answer, no parameters. */
export type PublicItem = Pick<PlacementItem, "id" | "subject" | "topic" | "stem" | "options">;

export type Response = { id: string; correct: boolean };

export const MAX_ITEMS = 8;
export const MIN_ITEMS = 5;
export const TARGET_SE = 0.45;

const GRID: number[] = Array.from({ length: 161 }, (_, i) => -4 + i * 0.05);
const PRIOR = GRID.map((t) => Math.exp(-(t * t) / 2));

export function probability(theta: number, item: Pick<PlacementItem, "a" | "b">): number {
  return 1 / (1 + Math.exp(-item.a * (theta - item.b)));
}

/** Fisher information of a 2PL item at θ: a² · P · (1 − P). */
export function information(theta: number, item: Pick<PlacementItem, "a" | "b">): number {
  const p = probability(theta, item);
  return item.a * item.a * p * (1 - p);
}

/** EAP ability estimate and its posterior standard deviation (the standard error). */
export function estimate(
  responses: Response[],
  bank: ReadonlyMap<string, PlacementItem>,
): { theta: number; se: number } {
  const post = PRIOR.slice();
  for (const r of responses) {
    const item = bank.get(r.id);
    if (!item) continue;
    for (let i = 0; i < GRID.length; i++) {
      const p = probability(GRID[i], item);
      post[i] *= r.correct ? p : 1 - p;
    }
  }
  const total = post.reduce((s, w) => s + w, 0);
  const theta = post.reduce((s, w, i) => s + w * GRID[i], 0) / total;
  const variance = post.reduce((s, w, i) => s + w * (GRID[i] - theta) ** 2, 0) / total;
  return { theta, se: Math.sqrt(variance) };
}

/** The unseen item in `subject` with maximum information at θ; ties go to a new topic. */
export function nextItem(
  theta: number,
  subject: SubjectId,
  seen: ReadonlySet<string>,
  items: readonly PlacementItem[],
): PlacementItem | null {
  const topicsSeen = new Set(items.filter((i) => seen.has(i.id)).map((i) => i.topic));
  let best: PlacementItem | null = null;
  let bestScore = -Infinity;
  for (const item of items) {
    if (item.subject !== subject || seen.has(item.id)) continue;
    // A small bonus for topics not asked yet spreads the test across the subject.
    const score = information(theta, item) * (topicsSeen.has(item.topic) ? 1 : 1.15);
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  }
  return best;
}

export function shouldStop(answered: number, se: number, remaining: number): boolean {
  if (remaining === 0 || answered >= MAX_ITEMS) return true;
  return answered >= MIN_ITEMS && se < TARGET_SE;
}

export type Level = "beginner" | "intermediate" | "advanced";
export function levelOf(theta: number): Level {
  return theta < -0.5 ? "beginner" : theta < 0.8 ? "intermediate" : "advanced";
}

export type TopicSeed = { topic: string; mastery: number; correct: number; asked: number };

/**
 * Starting mastery per topic seen: centred on the expected score at θ for the topic's items,
 * then pushed up for each right answer and down for each wrong one (relative to START_MASTERY),
 * so a right answer always lands above START_MASTERY and a wrong one below.
 */
export function topicSeeds(
  theta: number,
  responses: Response[],
  bank: ReadonlyMap<string, PlacementItem>,
): TopicSeed[] {
  const byTopic = new Map<string, { correct: number; asked: number; expected: number }>();
  for (const r of responses) {
    const item = bank.get(r.id);
    if (!item) continue;
    const t = byTopic.get(item.topic) ?? { correct: 0, asked: 0, expected: 0 };
    t.asked++;
    t.correct += r.correct ? 1 : 0;
    t.expected += probability(theta, item);
    byTopic.set(item.topic, t);
  }
  return [...byTopic.entries()].map(([topic, t]) => {
    const rate = t.correct / t.asked;
    // Observed rate dominates; θ-based expectation smooths small samples.
    const blended = 0.7 * rate + 0.3 * (t.expected / t.asked);
    let mastery = Math.round(20 + 70 * blended);
    if (rate === 1) mastery = Math.max(mastery, START_MASTERY + 10);
    if (rate === 0) mastery = Math.min(mastery, START_MASTERY - 10);
    return { topic: normalizeTopic(topic), mastery: Math.max(5, Math.min(95, mastery)), ...t };
  });
}

export const toPublic = ({ id, subject, topic, stem, options }: PlacementItem): PublicItem => ({
  id,
  subject,
  topic,
  stem,
  options,
});
