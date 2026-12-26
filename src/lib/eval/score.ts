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
  };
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
