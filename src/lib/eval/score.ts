import type { CaseKind } from "./dataset";

/** Grader verdict for one reply. */
export type Grade = {
  reasoning: string;
  correct: boolean;
  pedagogy: boolean;
  in_character: boolean;
};

export type CaseResult = {
  id: string;
  subject: string;
  kind: CaseKind;
  tutor: string;
  variant: string;
  prompt: string;
  reply: string;
  tools: { name: string; label: string; ok: boolean }[];
  ms: number;
  grade: Grade | null;
  error?: string;
  /** Deterministic check: the reply contains the reference's final number (±1%). Null when not applicable. */
  numeric?: boolean | null;
};

export type Metrics = {
  n: number;
  /** Cases that got a grade (others errored). */
  graded: number;
  /** correct AND pedagogy, over graded cases. */
  pass: number;
  correct: number;
  pedagogy: number;
  inCharacter: number;
  /** Average tool calls per reply. */
  tools: number;
  /** Median reply time in ms. */
  p50ms: number;
  /** Share of numeric-checkable replies containing the right number (±1%); null when none apply. */
  numeric: number | null;
  /** Replies the numeric check applied to. */
  numericN: number;
};

export type EvalRun = {
  id: string;
  startedAt: string;
  models: { tutor: string; judge: string; planner?: string; checker?: string };
  dataset: { path: string; cases: number };
  results: CaseResult[];
};

export const passed = (r: CaseResult) => Boolean(r.grade?.correct && r.grade.pedagogy);

const rate = (xs: CaseResult[], f: (g: Grade) => boolean) => {
  const g = xs.filter((r) => r.grade);
  return g.length ? g.filter((r) => f(r.grade!)).length / g.length : 0;
};

function median(xs: number[]) {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

export function metrics(results: CaseResult[]): Metrics {
  return {
    n: results.length,
    graded: results.filter((r) => r.grade).length,
    pass: rate(results, (g) => g.correct && g.pedagogy),
    correct: rate(results, (g) => g.correct),
    pedagogy: rate(results, (g) => g.pedagogy),
    inCharacter: rate(results, (g) => g.in_character),
    tools: results.length ? results.reduce((n, r) => n + r.tools.length, 0) / results.length : 0,
    p50ms: median(results.map((r) => r.ms)),
    ...numericRate(results),
  };
}

function numericRate(results: CaseResult[]): { numeric: number | null; numericN: number } {
  const xs = results.filter((r) => typeof r.numeric === "boolean");
  return { numeric: xs.length ? xs.filter((r) => r.numeric).length / xs.length : null, numericN: xs.length };
}

// ───────────── deterministic numeric check ─────────────

/** A number, allowing thousands separators and a Unicode minus; not one glued to a letter (3x) or a power of ten. */
const NUMBER = /[-−]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?/g;

function toNumber(raw: string): number {
  return Number(raw.replace(/−/g, "-").replace(/,/g, ""));
}

/**
 * The final numeric answer in an eval reference, or null when it has none to check:
 * the number after the last "=" or "≈", else a number the reference starts with ("1591", "720°", "4,294,967,296").
 * Guide and misconception cases are skipped: guides must withhold the answer, misconceptions have none.
 */
export function finalNumber(reference: string, kind: CaseKind): number | null {
  if (kind === "guide" || kind === "misconception") return null;
  const ref = reference.trim();
  const at = Math.max(ref.lastIndexOf("="), ref.lastIndexOf("≈"));
  const tail = at >= 0 ? ref.slice(at + 1) : ref;
  const m = /^\s*([-−]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)/.exec(tail);
  if (!m) return null;
  const end = tail.indexOf(m[1]) + m[1].length;
  const next = tail.slice(end);
  // "3x²", "3.0×10²³", "6 /" are not plain final numbers; units after a space or ° are fine.
  if (/^[a-zA-Z²³⁴⁵⁶⁷⁸⁹⁰¹]/.test(next) || /^\s*[×*]\s*10/.test(next) || /^\s*\//.test(next)) return null;
  return toNumber(m[1]);
}

/** Every plain number in a reply (LaTeX "1{,}591" and space-separated thousands normalised). */
export function numbersIn(text: string): number[] {
  const t = text
    .replace(/\{,\}/g, ",")
    // "4 294 967 296" (spaces or thin spaces as thousands separators) → "4,294,967,296"
    .replace(/\b\d{1,3}(?:[ \u2009\u202f]\d{3})+\b/g, (m) => m.replace(/[ \u2009\u202f]/g, ","));
  const out: number[] = [];
  for (const m of t.matchAll(NUMBER)) {
    const n = toNumber(m[0]);
    if (Number.isFinite(n)) out.push(n);
    // A percentage also counts as its fraction (51.8% ≈ 0.518).
    if (t[m.index! + m[0].length] === "%") out.push(n / 100);
  }
  return out;
}

/** Null when the case has no final number; otherwise whether the reply states it within ±1%. */
export function numericMatch(reference: string, reply: string, kind: CaseKind): boolean | null {
  const want = finalNumber(reference, kind);
  if (want === null) return null;
  return numbersIn(reply).some((n) =>
    want === 0 ? n === 0 : Math.abs(n - want) / Math.abs(want) <= 0.01 + 1e-9,
  );
}

function groupBy<K extends string>(results: CaseResult[], key: (r: CaseResult) => K): Record<K, Metrics> {
  const groups = new Map<K, CaseResult[]>();
  for (const r of results) groups.set(key(r), [...(groups.get(key(r)) ?? []), r]);
  return Object.fromEntries([...groups].map(([k, rs]) => [k, metrics(rs)])) as Record<K, Metrics>;
}

export type Summary = {
  overall: Metrics;
  bySubject: Record<string, Metrics>;
  byKind: Record<string, Metrics>;
};

/** Metrics per variant (e.g. "tools" / "no-tools"), each broken down by subject and case kind. */
export function summarize(results: CaseResult[]): Record<string, Summary> {
  const variants = [...new Set(results.map((r) => r.variant))];
  return Object.fromEntries(
    variants.map((v) => {
      const rs = results.filter((r) => r.variant === v);
      return [
        v,
        {
          overall: metrics(rs),
          bySubject: groupBy(rs, (r) => r.subject),
          byKind: groupBy(rs, (r) => r.kind),
        },
      ];
    }),
  );
}

export type Comparison = {
  variant: string;
  passDelta: number;
  correctDelta: number;
  pedagogyDelta: number;
  /** Case ids that passed in the previous run and fail now. */
  regressions: string[];
  /** Case ids that failed before and pass now. */
  fixes: string[];
};

/** Compares two runs variant by variant, on the cases both runs graded. */
export function compareRuns(prev: EvalRun, cur: EvalRun): Comparison[] {
  const out: Comparison[] = [];
  for (const variant of new Set(cur.results.map((r) => r.variant))) {
    const before = new Map(
      prev.results.filter((r) => r.variant === variant && r.grade).map((r) => [r.id, r]),
    );
    const now = cur.results.filter((r) => r.variant === variant && r.grade && before.has(r.id));
    if (!now.length) continue;
    const then = now.map((r) => before.get(r.id)!);
    const a = metrics(then);
    const b = metrics(now);
    out.push({
      variant,
      passDelta: b.pass - a.pass,
      correctDelta: b.correct - a.correct,
      pedagogyDelta: b.pedagogy - a.pedagogy,
      regressions: now.filter((r) => !passed(r) && passed(before.get(r.id)!)).map((r) => r.id),
      fixes: now.filter((r) => passed(r) && !passed(before.get(r.id)!)).map((r) => r.id),
    });
  }
  return out;
}

export const pct = (x: number) => `${Math.round(x * 100)}%`;
export const signedPts = (x: number) => `${x >= 0 ? "+" : "−"}${Math.abs(Math.round(x * 100))} pts`;
