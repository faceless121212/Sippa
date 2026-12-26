import { describe, expect, it } from "vitest";
import { harnessStats, quantile, type TraceRow } from "./harness-stats";

const row = (o: Partial<TraceRow>): TraceRow => ({
  id: 1,
  created_at: "2026-12-26T00:00:00Z",
  character_id: "hypatia",
  mode: "verified",
  plan: { intent: "solve", topic: "quadratics" },
  tools: [],
  verdict: "pass",
  issues: [],
  draft: null,
  ms_plan: 500,
  ms_tutor: 3000,
  ms_check: 4000,
  error: null,
  ...o,
});

describe("harnessStats", () => {
  it("separates fix rate (verified) from audit flag rate (streamed)", () => {
    const s = harnessStats([
      row({ verdict: "pass" }),
      row({ verdict: "revised" }),
      row({ verdict: "error" }),
      row({ mode: "streamed", verdict: "audit_flagged", plan: { intent: "chat", topic: "general" } }),
      row({ mode: "streamed", verdict: "audit_pass" }),
      row({ mode: "streamed", verdict: "skipped", plan: null, tools: [{ name: "calculate", ok: true }] }),
    ]);
    expect(s.total).toBe(6);
    expect(s.verified).toBe(3);
    expect(s.fixRate).toBe(0.5);
    expect(s.auditFlagRate).toBe(0.5);
    expect(s.checkerErrors).toBe(1);
    expect(s.plannerMissing).toBe(1);
    expect(s.intents[0]).toEqual(["solve", 4]);
    expect(s.topics).toEqual([["quadratics", 4]]);
    expect(s.tools).toEqual([["calculate", 1]]);
  });
  it("counts the check in the wait time only for verified replies", () => {
    const s = harnessStats([row({}), row({ mode: "streamed", verdict: "skipped" })]);
    expect(s.latency.total.p90).toBe(7500);
    expect(s.latency.total.p50).toBe(7500);
    expect(quantile([], 0.5)).toBe(0);
  });
  it("is empty-safe", () => {
    const s = harnessStats([]);
    expect(s.fixRate).toBeNull();
    expect(s.auditFlagRate).toBeNull();
  });
});
