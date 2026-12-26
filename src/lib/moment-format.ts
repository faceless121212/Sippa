/**
 * Learning moments: the short posts tutors share on the Moments feed.
 *
 * Stored as plain text in `moments.text` so no schema change is needed:
 *
 *   #puzzle
 *   What is the next number: 1, 1, 2, 3, 5, …?
 *   ||8: each number is the sum of the two before it.||
 *
 * The first line names the kind; an optional `||…||` block at the end is the hidden
 * answer. Older moments without a marker still render as plain posts.
 */

export const MOMENT_KINDS = {
  fact: { label: "Fact of the day", emoji: "💡" },
  puzzle: { label: "Daily puzzle", emoji: "🧩" },
  onthisday: { label: "On this day", emoji: "📅" },
  experiment: { label: "Try this at home", emoji: "🧪" },
  life: { label: "From my life", emoji: "📜" },
} as const;

export type MomentKind = keyof typeof MOMENT_KINDS;

export type ParsedMoment = { kind: MomentKind | null; body: string; answer: string | null };

const isKind = (k: string): k is MomentKind => k in MOMENT_KINDS;

export function encodeMoment(kind: MomentKind, body: string, answer?: string | null): string {
  const a = answer?.trim();
  return `#${kind}\n${body.trim()}${a ? `\n||${a}||` : ""}`;
}

export function parseMoment(text: string): ParsedMoment {
  const m = /^#([a-z]+)\n([\s\S]*)$/.exec(text.trim());
  if (!m || !isKind(m[1])) return { kind: null, body: text, answer: null };
  const rest = m[2];
  const ans = /\n?\|\|([\s\S]+?)\|\|\s*$/.exec(rest);
  return {
    kind: m[1],
    body: (ans ? rest.slice(0, ans.index) : rest).trim(),
    answer: ans ? ans[1].trim() : null,
  };
}

/** One readable line for places without the card UI (e.g. a reply that opens a chat). */
export function momentAsPlainText(text: string): string {
  const p = parseMoment(text);
  if (!p.kind) return text;
  return `${MOMENT_KINDS[p.kind].label}: ${p.body}${p.answer ? ` (Answer: ${p.answer})` : ""}`;
}

/**
 * Which kind a tutor posts today. "On this day" only when today really is the
 * anniversary of a date we've verified (tutor bios), so the date is never invented.
 */
export function pickMomentKind(
  today: Date,
  dates: { birthDate?: string; deathDate?: string } | undefined,
  rand: () => number = Math.random,
): { kind: MomentKind; anniversary?: { event: "born" | "died"; year: number } } {
  const md = `${String(today.getUTCMonth() + 1).padStart(2, "0")}-${String(today.getUTCDate()).padStart(2, "0")}`;
  for (const [event, iso] of [
    ["born", dates?.birthDate],
    ["died", dates?.deathDate],
  ] as const) {
    if (iso && iso.slice(5) === md)
      return { kind: "onthisday", anniversary: { event, year: +iso.slice(0, 4) } };
  }
  const r = rand();
  // Mostly facts and puzzles; experiments and life stories for variety.
  const kind: MomentKind = r < 0.35 ? "fact" : r < 0.65 ? "puzzle" : r < 0.85 ? "experiment" : "life";
  return { kind };
}
