import { describe, expect, it } from "vitest";
import type { TopicRow } from "./learner-model";
import {
  dayIndex,
  fallbackPath,
  fixTutor,
  lessonOpener,
  lessonScene,
  PATH_DAYS,
  PathSchema,
  pickTutor,
  sanitizePath,
  tutorsFor,
  type LessonDay,
} from "./path-core";

const now = new Date("2026-12-26T12:00:00.000Z");
const daysAgo = (d: number) => new Date(now.getTime() - d * 86_400_000).toISOString();
const row = (o: Partial<TopicRow>): TopicRow => ({
  subject: "math",
  topic: "x",
  mastery: 50,
  mistakes: [],
  observations: 1,
  last_practiced: daysAgo(0),
  stability: 10,
  due_at: daysAgo(-5),
  ...o,
});
const day = (o: Partial<LessonDay> = {}): LessonDay => ({
  subject: "physics",
  topic: "Ohm's Law",
  objective: "Use V = IR.",
  tutor_id: "michael-faraday",
  steps: ["a", "b", "c", "d"],
  check_question: "What is I when V = 6 V and R = 3 Ω?",
  review: false,
  ...o,
});

describe("tutors", () => {
  it("lists subject tutors, primary subject first", () => {
    expect(tutorsFor("cs")[0]).toBe("ada-lovelace");
    expect(tutorsFor("chemistry")).toContain("marie-curie");
    expect(tutorsFor("chemistry")).toContain("michael-faraday"); // secondary subject
    expect(tutorsFor("chemistry").indexOf("marie-curie")).toBeLessThan(
      tutorsFor("chemistry").indexOf("michael-faraday"),
    );
  });
  it("replaces a tutor who doesn't teach the subject", () => {
    expect(fixTutor(day({ tutor_id: "alan-turing" }), 0).tutor_id).toBe(pickTutor("physics", 0));
    expect(fixTutor(day(), 0).tutor_id).toBe("michael-faraday");
  });
});

describe("fallbackPath", () => {
  it("puts due reviews first, then weak topics, then starter topics", () => {
    const rows = [
      row({
        topic: "derivatives",
        mastery: 70,
        due_at: daysAgo(1),
        last_practiced: daysAgo(3),
        stability: 1,
      }),
      row({ topic: "fractions", mastery: 20 }),
      row({ topic: "strong one", mastery: 95 }),
    ];
    const path = fallbackPath(rows, { goal: null, exam: null, main_subject: "math" }, now);
    expect(path).toHaveLength(PATH_DAYS);
    expect(path[0]).toMatchObject({ topic: "derivatives", review: true });
    expect(path[1]).toMatchObject({ topic: "fractions", review: false });
    expect(path.map((d) => d.topic)).not.toContain("strong one");
    expect(new Set(path.map((d) => d.topic)).size).toBe(PATH_DAYS);
    for (const d of path) {
      expect(d.steps).toHaveLength(3);
      expect(tutorsFor(d.subject)).toContain(d.tutor_id);
    }
    expect(PathSchema.safeParse({ days: path }).success).toBe(true);
  });
  it("starts a new learner at the foundations of their main subject", () => {
    const path = fallbackPath([], { goal: null, exam: null, main_subject: "chemistry" }, now);
    expect(path[0].topic).toBe("atoms and isotopes");
    expect(path.every((d) => d.subject === "chemistry")).toBe(true);
  });
});

describe("sanitizePath", () => {
  it("normalises topics, trims steps and fixes tutors", () => {
    const path = sanitizePath(
      Array.from({ length: 8 }, (_, i) => day({ tutor_id: i === 2 ? "euclid" : "michael-faraday" })),
    )!;
    expect(path).toHaveLength(PATH_DAYS);
    expect(path[0].topic).toBe("ohm's law");
    expect(path[0].steps).toHaveLength(3);
    expect(tutorsFor("physics")).toContain(path[2].tutor_id);
  });
  it("rejects paths that are too short after cleaning", () => {
    expect(sanitizePath([day(), day({ topic: " " })])).toBeNull();
  });
});

describe("dayIndex", () => {
  it("counts calendar days from the plan's start and stops after 7", () => {
    expect(dayIndex("2026-12-26T01:00:00Z", now)).toBe(0);
    expect(dayIndex("2026-12-25T23:00:00Z", now)).toBe(1);
    expect(dayIndex("2026-12-20T09:00:00Z", now)).toBe(6);
    expect(dayIndex("2026-12-19T09:00:00Z", now)).toBeNull();
    expect(dayIndex("2026-12-27T09:00:00Z", now)).toBeNull();
  });
});

describe("lesson chat", () => {
  it("opens with the plan and ends with a question", () => {
    const o = lessonOpener(day({ steps: ["a", "b", "c"], review: true }));
    expect(o).toContain("**Today's 5-minute lesson: Ohm's Law** (review)");
    expect(o).toContain("3. c");
    expect(o.trim().endsWith("guess.")).toBe(true);
    expect(lessonScene(day())).toContain('"What is I when V = 6 V and R = 3 Ω?"');
  });
});
