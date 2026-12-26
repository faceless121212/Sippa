/** "Too easy / too hard" taps on tutor replies, turned into a hint for the lesson planner. */

export type DifficultyLevel = "easy" | "hard";
export type DifficultyRow = { level: DifficultyLevel; created_at: string };

/** Only the last few taps count; older ones describe a learner who has moved on. */
export const DIFFICULTY_WINDOW = 10;
/** Taps older than this are ignored. */
const MAX_AGE_DAYS = 14;

/**
 * One line for the planner, or null when there's no clear signal. Recent taps weigh more,
 * so "hard, hard, easy" (newest first) still reads as "a bit too hard".
 */
export function difficultyNote(rows: DifficultyRow[], now = new Date()): string | null {
  const cutoff = now.getTime() - MAX_AGE_DAYS * 86_400_000;
  const recent = rows
    .filter((r) => Date.parse(r.created_at) >= cutoff)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, DIFFICULTY_WINDOW);
  if (!recent.length) return null;
  // Newest tap weight 1, then 0.7, 0.49, ...
  let score = 0;
  let weight = 0;
  recent.forEach((r, i) => {
    const w = 0.7 ** i;
    score += (r.level === "hard" ? 1 : -1) * w;
    weight += w;
  });
  const lean = score / weight; // -1 = all easy, +1 = all hard
  const n = recent.length;
  if (lean >= 0.5)
    return `Learner said recent explanations were too hard (${n} recent rating${n > 1 ? "s" : ""}): slow down, use smaller steps, define terms, and check understanding before moving on.`;
  if (lean >= 0.2)
    return "Learner found some recent explanations a bit hard: add one more intermediate step than usual.";
  if (lean <= -0.5)
    return `Learner said recent explanations were too easy (${n} recent rating${n > 1 ? "s" : ""}): skip basics, go faster, and offer a harder challenge problem.`;
  if (lean <= -0.2)
    return "Learner found some recent explanations a bit easy: tighten the explanation and raise the difficulty slightly.";
  return null;
}
