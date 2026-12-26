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
  };
}
