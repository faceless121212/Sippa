import { describe, expect, it } from "vitest";
import { encodeMoment, momentAsPlainText, parseMoment, pickMomentKind } from "./moment-format";

describe("moment format", () => {
  it("round-trips a puzzle with its hidden answer", () => {
    const t = encodeMoment("puzzle", "What comes next: 1, 1, 2, 3, 5, …?", "8: add the two before.");
    expect(parseMoment(t)).toEqual({
      kind: "puzzle",
      body: "What comes next: 1, 1, 2, 3, 5, …?",
      answer: "8: add the two before.",
    });
  });

  it("keeps math and multi-line bodies intact", () => {
    const t = encodeMoment("fact", "Euler showed $e^{i\\pi} + 1 = 0$.\nFive constants, one line.");
    expect(parseMoment(t)).toEqual({
      kind: "fact",
      body: "Euler showed $e^{i\\pi} + 1 = 0$.\nFive constants, one line.",
      answer: null,
    });
  });

  it("treats old moments and unknown markers as plain posts", () => {
    expect(parseMoment("A calm morning in the lab.")).toEqual({
      kind: null,
      body: "A calm morning in the lab.",
      answer: null,
    });
    expect(parseMoment("#selfie\nHello").kind).toBeNull();
  });

  it("flattens to one readable line for chat", () => {
    expect(momentAsPlainText(encodeMoment("puzzle", "2 + 2?", "4"))).toBe("Daily puzzle: 2 + 2? (Answer: 4)");
    expect(momentAsPlainText("plain")).toBe("plain");
  });
});

describe("choosing today's kind", () => {
  const curie = { birthDate: "1867-11-07", deathDate: "1934-07-04" };

  it("posts 'On this day' only on a verified anniversary", () => {
    expect(pickMomentKind(new Date("2026-11-07T12:00:00Z"), curie)).toEqual({
      kind: "onthisday",
      anniversary: { event: "born", year: 1867 },
    });
    expect(pickMomentKind(new Date("2026-07-04T08:00:00Z"), curie).anniversary).toEqual({
      event: "died",
      year: 1934,
    });
  });

  it("never invents an anniversary on other days or without dates", () => {
    for (const r of [0, 0.4, 0.7, 0.9, 0.999]) {
      expect(pickMomentKind(new Date("2026-03-01T00:00:00Z"), curie, () => r).kind).not.toBe("onthisday");
      expect(pickMomentKind(new Date("2026-11-07T00:00:00Z"), undefined, () => r).kind).not.toBe("onthisday");
    }
  });

  it("mixes facts, puzzles, experiments and life stories", () => {
    const d = new Date("2026-03-01T00:00:00Z");
    expect([0.1, 0.5, 0.8, 0.95].map((r) => pickMomentKind(d, curie, () => r).kind)).toEqual([
      "fact",
      "puzzle",
      "experiment",
      "life",
    ]);
  });
});
