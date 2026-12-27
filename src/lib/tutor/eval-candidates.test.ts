import { describe, expect, it } from "vitest";
import { candidateCaseId, isCaseKind, kindFor, referenceFrom } from "./eval-candidates";

describe("eval candidates", () => {
  it("maps intents and issue wording to case kinds", () => {
    expect(kindFor("solve", [{ claim: "v = 12 m/s", problem: "It is 14 m/s." }])).toBe("direct");
    expect(kindFor("review", [])).toBe("misconception");
    expect(
      kindFor("solve", [{ claim: "Gives the full answer x = 17", problem: "Plan said to hold back." }]),
    ).toBe("guide");
    expect(
      kindFor("explain", [
        { claim: "Said their working was right", problem: "The learner's working drops a sign." },
      ]),
    ).toBe("check");
    expect(kindFor(undefined, [])).toBe("direct");
  });
  it("builds a grader reference and stable ids", () => {
    const ref = referenceFrom([{ claim: "g = 9.8 km/s²", problem: "g ≈ 9.81 m/s²." }]);
    expect(ref).toContain("Must not claim: g = 9.8 km/s² Correct: g ≈ 9.81 m/s².");
    expect(referenceFrom([])).toBe("");
    expect(candidateCaseId(42, "physics")).toBe("prod-physics-42");
    expect(isCaseKind("check")).toBe(true);
    expect(isCaseKind("chat")).toBe(false);
  });
});
