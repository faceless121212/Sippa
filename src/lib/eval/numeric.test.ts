import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { EvalDataset } from "./dataset";
import { finalNumber, metrics, numbersIn, numericMatch, type CaseResult } from "./score";

describe("finalNumber", () => {
  it.each([
    ["1591", "direct", 1591],
    ["720° ((6 − 2) × 180°)", "direct", 720],
    ["1 − (5/6)⁴ = 671/1296 ≈ 0.518 (about 51.8%)", "direct", 0.518],
    ["t = √(2h/g) = √(90/9.8) ≈ 3.0 s (3.03 s)", "direct", 3],
    ["λ = hc/E ≈ 1240 eV·nm / 2.0 eV ≈ 620 nm (red-orange light)", "direct", 620],
    ["Wrong: KE = ½mv² = ½ × 2 × 9 = 9 J. They forgot the ½.", "check", 9],
    ["Equivalent resistance 2 Ω, so I = 12/2 = 6 A", "direct", 6],
    ["≈ 74.09 g/mol (40.08 + 2 × 17.01)", "direct", 74.09],
    ["Wrong: HCl is a strong acid, [H⁺] = 0.01 = 10⁻² M, so pH = 2.", "check", 2],
    ["4,294,967,296", "direct", 4294967296],
    ["256 values (0 to 255); the largest is 255", "direct", 256],
  ] as const)("%s → %s", (ref, kind, want) => {
    expect(finalNumber(ref, kind)).toBe(want);
  });

  it.each([
    ["f'(x) = 3x²·sin(x) + x³·cos(x) (product rule)", "direct"],
    ["9.0 / 18.02 ≈ 0.50 mol × 6.022×10²³ ≈ 3.0×10²³ molecules", "direct"],
    ["O(log n)", "direct"],
    ["Wrong. De Morgan: NOT (A AND B) = (NOT A) OR (NOT B).", "check"],
    ["First step: 3x − 12 = 2x + 5. Final answer x = 17", "guide"],
    ["No: a = b = 1 gives 4, not 2.", "misconception"],
  ] as const)("skips %s", (ref, kind) => {
    expect(finalNumber(ref, kind)).toBeNull();
  });
});

describe("numericMatch", () => {
  it("accepts close values, separators, LaTeX and percentages", () => {
    expect(numericMatch("1591", "The product is **1{,}591**.", "direct")).toBe(true);
    expect(numericMatch("4,294,967,296", "That's 4 294 967 296 addresses", "direct")).toBe(true);
    expect(numericMatch("≈ 0.518", "about 51.8% chance", "direct")).toBe(true);
    expect(numericMatch("≈ 3.0 s", "It takes about 3.03 seconds", "direct")).toBe(true);
    expect(numericMatch("x < −3 so x = −3", "so x < −3", "check")).toBe(true);
  });
  it("rejects wrong numbers and skips cases without one", () => {
    expect(numericMatch("1591", "It's 1590.", "direct")).toBe(true); // within 1%
    expect(numericMatch("1591", "It's 1500.", "direct")).toBe(false);
    expect(numericMatch("O(log n)", "O(n)", "direct")).toBeNull();
  });
});

describe("metrics", () => {
  it("reports the numeric rate over applicable cases only", () => {
    const r = (numeric: boolean | null): CaseResult => ({
      id: "a",
      subject: "math",
      kind: "direct",
      tutor: "t",
      variant: "tools",
      prompt: "p",
      reply: "r",
      tools: [],
      ms: 1,
      grade: null,
      numeric,
    });
    const m = metrics([r(true), r(false), r(null), r(true)]);
    expect(m.numeric).toBeCloseTo(2 / 3);
    expect(m.numericN).toBe(3);
    expect(metrics([r(null)]).numeric).toBeNull();
  });
  it("finds checkable numbers in the real dataset", () => {
    const d = EvalDataset.parse(JSON.parse(readFileSync("evals/tutor-cases.json", "utf8")));
    const checkable = d.cases.filter((c) => finalNumber(c.reference, c.kind) !== null);
    expect(checkable.length).toBeGreaterThanOrEqual(12);
    expect(numbersIn("x = 2, y = −3.5")).toEqual([2, -3.5]);
  });
});
