import { describe, expect, it } from "vitest";
import { applyObservation, type TopicRow } from "./learner-model";
import {
  dueTopics,
  effectiveMastery,
  intervalDays,
  MAX_STABILITY,
  nextStability,
  retrievability,
  reviewNote,
  schedule,
} from "./srs";

const now = new Date("2026-12-26T12:00:00.000Z");
const daysAgo = (d: number) => new Date(now.getTime() - d * 86_400_000).toISOString();
const row = (o: Partial<TopicRow>): TopicRow => ({
  subject: "math",
  topic: "chain rule",
  mastery: 50,
  mistakes: [],
  observations: 1,
  last_practiced: daysAgo(0),
  ...o,
});

describe("stability", () => {
  it("shrinks on a struggle and grows on progress, more on mastery", () => {
    expect(nextStability(4, "struggled")).toBe(2);
    expect(nextStability(1, "struggled")).toBe(0.5);
    expect(nextStability(4, "progressing")).toBe(8.8);
    expect(nextStability(4, "mastered")).toBe(14);
    expect(nextStability(undefined, "mastered")).toBe(4);
    expect(nextStability(100, "mastered")).toBe(MAX_STABILITY);
  });
  it("spreads reviews out as the learner keeps getting it right", () => {
    let s: number | undefined;
    const gaps: number[] = [];
    for (let i = 0; i < 4; i++) {
      s = schedule(s, "mastered", now).stability;
      gaps.push(intervalDays(s));
    }
    expect(gaps).toEqual([...gaps].sort((a, b) => a - b));
    expect(gaps[3]).toBeGreaterThan(30);
  });
  it("schedules the due date at the target recall", () => {
    const { stability, due_at } = schedule(1, "progressing", now);
    const r = retrievability({ last_practiced: now.toISOString(), stability }, new Date(due_at));
    expect(r).toBeCloseTo(0.7, 5);
  });
});

describe("forgetting", () => {
  it("decays recall and effective mastery with time", () => {
    const fresh = row({ mastery: 90, stability: 5, last_practiced: daysAgo(0) });
    const stale = row({ mastery: 90, stability: 5, last_practiced: daysAgo(20) });
    expect(retrievability(fresh, now)).toBe(1);
    expect(retrievability(stale, now)).toBeCloseTo(Math.exp(-4), 5);
    expect(effectiveMastery(fresh, now)).toBe(90);
    expect(effectiveMastery(stale, now)).toBe(55);
  });
});

describe("dueTopics and reviewNote", () => {
  const rows = [
    row({ topic: "fresh", stability: 10, last_practiced: daysAgo(1), due_at: daysAgo(-2) }),
    row({
      topic: "overdue",
      stability: 2,
      last_practiced: daysAgo(6),
      due_at: daysAgo(5),
      mistakes: ["dropped the inner derivative"],
    }),
    row({ topic: "legacy", last_practiced: daysAgo(2) }), // no schedule yet: derived from last practice
    row({
      topic: "ohm's law",
      subject: "physics",
      stability: 1,
      last_practiced: daysAgo(4),
      due_at: daysAgo(3),
    }),
  ];
  it("returns only due topics, least remembered first", () => {
    expect(dueTopics(rows, now).map((r) => r.topic)).toEqual(["ohm's law", "overdue", "legacy"]);
  });
  it("writes a planner block for the tutor's subjects only", () => {
    const note = reviewNote(rows, ["math"], now)!;
    expect(note).toContain("<due_for_review>");
    expect(note).toContain("- overdue (math): practised 6 days ago");
    expect(note).toContain("last mistake: dropped the inner derivative");
    expect(note).not.toContain("ohm's law");
    expect(note).not.toContain("fresh");
    expect(reviewNote(rows, ["cs"], now)).toBeNull();
  });
  it("is maintained by applyObservation", () => {
    const r = applyObservation(
      row({ stability: 3 }),
      { subject: "math", topic: "chain rule", signal: "mastered", mistake: null },
      now,
    );
    expect(r.stability).toBe(10.5);
    expect(dueTopics([r], now)).toHaveLength(0);
  });
});
