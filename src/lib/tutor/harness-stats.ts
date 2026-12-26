import { cachedShare, costUsd, type Usage } from "./usage";

/** Aggregates tutor_traces rows for the admin harness dashboard (pure, testable). */

export type TraceRow = {
  id: number;
  created_at: string;
  character_id: string | null;
  mode: "verified" | "streamed";
  plan: { intent?: string; topic?: string; goal?: string; steps?: string[] } | null;
  tools: { name: string; ok: boolean; input?: unknown; output?: string }[];
  verdict: string;
  issues: { claim: string; problem: string }[];
  draft: string | null;
  ms_plan: number;
  ms_tutor: number;
  ms_check: number;
  error: string | null;
  user_id?: string | null;
  chat_id?: string | null;
  message_id?: number | null;
  /** Tokens per stage (migration 0020); absent on older rows. */
  usage?: Usage | null;
  cost_usd?: number | string | null;
};

export type HarnessStats = {
  total: number;
  verified: number;
  streamed: number;
  /** Of verified replies the checker finished, the share it had to fix. */
  fixRate: number | null;
  /** Of audited streamed replies, the share the checker flagged (errors that reached learners). */
  auditFlagRate: number | null;
  audited: number;
  checkerErrors: number;
  plannerMissing: number;
  latency: Record<"plan" | "tutor" | "check" | "total", { p50: number; p90: number }>;
  intents: [string, number][];
  topics: [string, number][];
  tools: [string, number][];
  cost: {
    /** Rows with usage recorded (older rows have none and are left out). */
    priced: number;
    total: number;
    mean: number | null;
    p50: number | null;
    /** Spend per learner per day they were active: total ÷ distinct (user, UTC day) pairs. */
    perLearnerDay: number | null;
    /** Share of input tokens read from the prompt cache, over priced rows. */
    cachedShare: number | null;
  };
};

export function quantile(xs: number[], q: number): number {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(q * s.length))];
}

const ratio = (a: number, b: number) => (b ? a / b : null);

function counts(xs: string[], top = 8): [string, number][] {
  const m = new Map<string, number>();
  for (const x of xs) m.set(x, (m.get(x) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, top);
}

export function harnessStats(rows: TraceRow[]): HarnessStats {
  const verified = rows.filter((r) => r.mode === "verified");
  const checked = verified.filter((r) => r.verdict === "pass" || r.verdict === "revised");
  const audited = rows.filter((r) => r.verdict === "audit_pass" || r.verdict === "audit_flagged");
  const lat = (pick: (r: TraceRow) => number, from = rows) => {
    const xs = from.map(pick);
    return { p50: quantile(xs, 0.5), p90: quantile(xs, 0.9) };
  };
  return {
    total: rows.length,
    verified: verified.length,
    streamed: rows.length - verified.length,
    fixRate: ratio(checked.filter((r) => r.verdict === "revised").length, checked.length),
    auditFlagRate: ratio(audited.filter((r) => r.verdict === "audit_flagged").length, audited.length),
    audited: audited.length,
    checkerErrors: rows.filter((r) => r.verdict === "error" || r.verdict === "audit_error").length,
    plannerMissing: rows.filter((r) => !r.plan).length,
    latency: {
      plan: lat((r) => r.ms_plan),
      tutor: lat((r) => r.ms_tutor),
      check: lat((r) => r.ms_check, verified),
      // What the learner waits for: the check only delays verified replies.
      total: lat((r) => r.ms_plan + r.ms_tutor + (r.mode === "verified" ? r.ms_check : 0)),
    },
    intents: counts(rows.map((r) => r.plan?.intent ?? "no plan")),
    topics: counts(rows.flatMap((r) => (r.plan?.topic && r.plan.topic !== "general" ? [r.plan.topic] : []))),
    tools: counts(rows.flatMap((r) => r.tools.map((t) => t.name))),
    cost: costStats(rows),
  };
}

/** Cost of a row: the stored cost_usd (numeric comes back as a string), else computed from usage. */
export function rowCost(r: TraceRow): number | null {
  if (r.cost_usd !== null && r.cost_usd !== undefined && r.cost_usd !== "") return Number(r.cost_usd);
  return r.usage ? costUsd(r.usage) : null;
}

function costStats(rows: TraceRow[]): HarnessStats["cost"] {
  const priced = rows.flatMap((r) => {
    const c = rowCost(r);
    return c === null || !Number.isFinite(c) ? [] : [{ r, c }];
  });
  const costs = priced.map((p) => p.c);
  const total = costs.reduce((a, b) => a + b, 0);
  const learnerDays = new Set(
    priced.filter((p) => p.r.user_id).map((p) => `${p.r.user_id}:${p.r.created_at.slice(0, 10)}`),
  ).size;
  let cached = 0;
  let input = 0;
  for (const { r } of priced) {
    const share = cachedShare(r.usage);
    if (share === null || !r.usage) continue;
    const all = Object.values(r.usage).reduce((n, s) => n + s.input + s.cache_read + s.cache_write, 0);
    cached += share * all;
    input += all;
  }
  return {
    priced: priced.length,
    total,
    mean: costs.length ? total / costs.length : null,
    p50: costs.length ? quantile(costs, 0.5) : null,
    perLearnerDay: learnerDays ? total / learnerDays : null,
    cachedShare: input ? cached / input : null,
  };
}
