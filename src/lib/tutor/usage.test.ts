import { describe, expect, it } from "vitest";
import { addUsage, cachedShare, costUsd, priceFor, stageCostUsd, type Usage } from "./usage";

describe("usage", () => {
  it("accumulates calls per stage", () => {
    const u: Usage = {};
    addUsage(u, "tutor", "claude-sonnet-5", { input_tokens: 1000, output_tokens: 200 });
    addUsage(u, "tutor", "claude-sonnet-5", {
      input_tokens: 500,
      output_tokens: 100,
      cache_read_input_tokens: 2000,
      cache_creation_input_tokens: null,
    });
    addUsage(u, "planner", "claude-haiku-5-5", null);
    expect(u.tutor).toEqual({
      model: "claude-sonnet-5",
      input: 1500,
      cache_read: 2000,
      cache_write: 0,
      output: 300,
      calls: 2,
    });
    expect(u.planner).toBeUndefined();
  });

  it("prices input, output and cache tokens", () => {
    // 1M input at $2 + 1M output at $10 + 1M cache read at $0.20 + 1M cache write at $2.50
    expect(
      stageCostUsd({
        model: "claude-sonnet-5-6",
        input: 1e6,
        output: 1e6,
        cache_read: 1e6,
        cache_write: 1e6,
        calls: 1,
      }),
    ).toBeCloseTo(14.7);
    const u: Usage = {
      planner: {
        model: "claude-haiku-5-5",
        input: 2000,
        output: 300,
        cache_read: 0,
        cache_write: 0,
        calls: 1,
      },
      checker: { model: "unknown-model", input: 5000, output: 500, cache_read: 0, cache_write: 0, calls: 2 },
    };
    expect(costUsd(u)).toBe(0.00035);
    expect(costUsd(null)).toBe(0);
  });

  it("matches models with suffixes and reports the cached share", () => {
    expect(priceFor("claude-sonnet-5-6[1m]")?.input).toBe(2);
    expect(priceFor("gpt-4")).toBeUndefined();
    const u: Usage = {
      tutor: { model: "x", input: 100, cache_read: 300, cache_write: 100, output: 0, calls: 1 },
    };
    expect(cachedShare(u)).toBe(0.6);
    expect(cachedShare({})).toBeNull();
  });
});
