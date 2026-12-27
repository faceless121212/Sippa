import { describe, expect, it } from "vitest";
import type { TopicRow } from "@/lib/tutor/learner-model";
import { composeWeeklyEmail, weeklyStats } from "./weekly-progress";

const now = new Date("2026-12-28T08:00:00.000Z");
const daysAgo = (d: number) => new Date(now.getTime() - d * 86_400_000).toISOString();
const row = (o: Partial<TopicRow>): TopicRow => ({
  subject: "math",
  topic: "x",
  mastery: 50,
  mistakes: [],
  observations: 3,
  last_practiced: daysAgo(1),
  stability: 10,
  due_at: daysAgo(-3),
  ...o,
});

const previous = [
  row({ topic: "chain rule", mastery: 40, mistakes: ["forgot the inner derivative", "sign error"] }),
  row({ topic: "limits", mastery: 70 }),
  row({ topic: "vectors", mastery: 60 }),
];
const current = [
  row({ topic: "chain rule", mastery: 85, mistakes: ["sign error"] }),
  row({ topic: "limits", mastery: 75 }),
  row({ topic: "vectors", mastery: 30, last_practiced: daysAgo(12), due_at: daysAgo(2) }),
  row({ topic: "new topic", mastery: 60 }),
];

describe("weekly progress email", () => {
  it("measures gains against last week's snapshot", () => {
    const s = weeklyStats({
      name: "Ana",
      previous,
      current,
      next: null,
      appUrl: "https://www.sippa.tech",
      now,
    });
    expect(s.practised).toBe(3);
    expect(s.improved).toEqual([
      { topic: "chain rule", from: 40, to: 85 },
      { topic: "limits", from: 70, to: 75 },
    ]);
    expect(s.newlyStrong).toEqual(["chain rule"]);
    expect(s.mistakesFixed).toEqual([{ topic: "chain rule", mistake: "forgot the inner derivative" }]);
    expect(s.dueForReview).toEqual(["vectors"]);
    expect(s.nextGoal).toBe("Strengthen vectors");
  });
  it("composes text and escaped HTML with the next lesson", () => {
    const e = composeWeeklyEmail({
      name: "<Ana>",
      previous,
      current,
      next: {
        subject: "math",
        topic: "product rule",
        objective: "Differentiate products.",
        tutor_id: "leonhard-euler",
        steps: ["a", "b", "c"],
        check_question: "?",
        review: false,
      },
      appUrl: "https://www.sippa.tech/",
      now,
    });
    expect(e.subject).toBe("Your week on Sippa: 3 topics practised, 1 mastered");
    expect(e.text).toContain("- chain rule: 40 → 85/100");
    expect(e.text).toContain("Next up:\n- product rule: Differentiate products.");
    expect(e.text).toContain("https://www.sippa.tech/app");
    expect(e.html).toContain("&#60;Ana&#62;");
    expect(e.html).not.toContain("<Ana>");
  });
  it("nudges when nothing was practised, and works without a snapshot", () => {
    const e = composeWeeklyEmail({
      name: null,
      previous: null,
      current: [row({ topic: "limits", last_practiced: daysAgo(20) })],
      next: null,
      appUrl: "https://x.test",
      now,
    });
    expect(e.subject).toBe("Your tutors saved your place on Sippa");
    expect(e.stats.improved).toEqual([]);
    expect(e.text.startsWith("Hi,")).toBe(true);
  });
});
