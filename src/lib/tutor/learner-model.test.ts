import { describe, expect, it } from "vitest";
import {
  applyObservation,
  band,
  learnerNote,
  normalizeTopic,
  START_MASTERY,
  type TopicRow,
} from "./learner-model";

const now = new Date("2026-12-25T12:00:00Z");
const row = (over: Partial<TopicRow> = {}): TopicRow => ({
  subject: "math",
  topic: "linear equations",
  mastery: 50,
  mistakes: [],
  observations: 1,
  last_practiced: "2026-12-20T00:00:00.000Z",
  ...over,
});

describe("applyObservation", () => {
  it("starts a new topic at the starting mastery, then applies the step", () => {
    const r = applyObservation(
      null,
      {
        subject: "physics",
        topic: "  Newton's Second Law! ",
        signal: "struggled",
        mistake: "used mass instead of weight",
      },
      now,
    );
    expect(r).toEqual({
      subject: "physics",
      topic: "newton's second law",
      mastery: START_MASTERY - 10,
      mistakes: ["used mass instead of weight"],
      observations: 1,
      last_practiced: now.toISOString(),
      // Spaced repetition: a struggle shrinks stability, so the topic is due again within hours.
      stability: 0.5,
      due_at: new Date(now.getTime() + 0.5 * Math.log(1 / 0.7) * 86_400_000).toISOString(),
    });
  });

  it("moves mastery by signal and clamps to 0–100", () => {
    expect(
      applyObservation(row({ mastery: 50 }), {
        subject: "math",
        topic: "x",
        signal: "progressing",
        mistake: null,
      }).mastery,
    ).toBe(60);
    expect(
      applyObservation(row({ mastery: 90 }), {
        subject: "math",
        topic: "x",
        signal: "mastered",
        mistake: null,
      }).mastery,
    ).toBe(100);
    expect(
      applyObservation(row({ mastery: 5 }), {
        subject: "math",
        topic: "x",
        signal: "struggled",
        mistake: null,
      }).mastery,
    ).toBe(0);
  });

  it("keeps the last three distinct mistakes, newest first", () => {
    let r = row({ mistakes: ["a", "b", "c"] });
    r = applyObservation(r, { subject: "math", topic: "x", signal: "struggled", mistake: "d" });
    expect(r.mistakes).toEqual(["d", "a", "b"]);
    r = applyObservation(r, { subject: "math", topic: "x", signal: "struggled", mistake: "B" });
    expect(r.mistakes).toEqual(["B", "d", "a"]);
    r = applyObservation(r, { subject: "math", topic: "x", signal: "progressing", mistake: null });
    expect(r.mistakes).toEqual(["B", "d", "a"]);
    expect(r.observations).toBe(4);
  });
});

describe("normalizeTopic", () => {
  it("lower-cases, strips punctuation and caps length", () => {
    expect(normalizeTopic("  Quadratic   Equations. ")).toBe("quadratic equations");
    expect(normalizeTopic("Big-O / complexity")).toBe("big-o / complexity");
    expect(normalizeTopic("a".repeat(80))).toHaveLength(60);
  });
});

describe("learnerNote", () => {
  it("is null when nothing is known for the tutor's subjects", () => {
    expect(learnerNote([], ["math"])).toBeNull();
    expect(learnerNote([row({ subject: "chemistry" })], ["math", "physics"])).toBeNull();
  });

  it("lists weakest topics first with mistakes, then strong ones", () => {
    const note = learnerNote(
      [
        row({ topic: "fractions", mastery: 70 }),
        row({ topic: "derivatives", mastery: 20, mistakes: ["dropped the chain rule"] }),
        row({ topic: "algebra", mastery: 95 }),
        row({ subject: "chemistry", topic: "moles", mastery: 10 }),
      ],
      ["math"],
    )!;
    expect(note).toContain("<learner_model>");
    expect(note.indexOf("derivatives")).toBeLessThan(note.indexOf("fractions"));
    expect(note).toContain("recent mistakes: dropped the chain rule");
    expect(note).toContain("Comfortable with: algebra");
    expect(note).not.toContain("moles");
  });

  it("bands mastery", () => {
    expect([band(10), band(60), band(80)]).toEqual(["weak", "learning", "strong"]);
  });
});
