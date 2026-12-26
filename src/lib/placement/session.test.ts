import { describe, expect, it } from "vitest";
import { START_MASTERY } from "@/lib/tutor/learner-model";
import { MAX_ITEMS } from "./irt";
import { ITEM_BY_ID } from "./items";
import { lessonPrompt, runStep, StepInput, type Step } from "./session";

/** Drives a whole test, answering with `answerWith(itemId)`. */
function drive(subject: StepInput["subject"], answerWith: (id: string) => boolean) {
  const answers: StepInput["answers"] = [];
  for (let k = 0; k <= MAX_ITEMS; k++) {
    const s = runStep({ subject, answers }) as Step;
    if (s.done) return { result: s.result, answers, last: s.last };
    const key = ITEM_BY_ID.get(s.item.id)!;
    const choice = answerWith(s.item.id) ? key.answer : (key.answer + 1) % key.options.length;
    answers.push({ id: s.item.id, choice });
  }
  throw new Error("did not stop");
}

describe("runStep", () => {
  it("starts with a public item (no answer key) and no feedback", () => {
    const s = runStep({ subject: "physics", answers: [] });
    expect("error" in s).toBe(false);
    if ("error" in s || s.done) throw new Error();
    expect(s.item.subject).toBe("physics");
    expect(s.item).not.toHaveProperty("answer");
    expect(s.last).toBeNull();
  });
  it("scores from the server key and reveals the answer only after submission", () => {
    const first = runStep({ subject: "math", answers: [] });
    if ("error" in first || first.done) throw new Error();
    const key = ITEM_BY_ID.get(first.item.id)!;
    const s = runStep({ subject: "math", answers: [{ id: key.id, choice: key.answer }] });
    if ("error" in s) throw new Error();
    expect(s.last).toEqual({ id: key.id, correct: true, answer: key.answer });
  });
  it("rejects foreign, repeated or out-of-range answers", () => {
    expect(runStep({ subject: "math", answers: [{ id: "p-ke", choice: 0 }] })).toHaveProperty("error");
    expect(
      runStep({
        subject: "math",
        answers: [
          { id: "m-log", choice: 0 },
          { id: "m-log", choice: 1 },
        ],
      }),
    ).toHaveProperty("error");
    expect(runStep({ subject: "chemistry", answers: [{ id: "c-ph3", choice: 5 }] })).toHaveProperty("error");
    expect(StepInput.safeParse({ subject: "biology", answers: [] }).success).toBe(false);
  });
  it("finishes in 5–8 questions; a strong learner places higher than a weak one", () => {
    const strong = drive("math", () => true);
    const weak = drive("math", () => false);
    for (const r of [strong, weak]) {
      expect(r.answers.length).toBeGreaterThanOrEqual(5);
      expect(r.answers.length).toBeLessThanOrEqual(MAX_ITEMS);
    }
    expect(strong.result.theta).toBeGreaterThan(weak.result.theta);
    expect(strong.result.level).toBe("advanced");
    expect(weak.result.level).toBe("beginner");
    expect(weak.result.weak.length).toBeGreaterThan(0);
    expect(weak.result.focus).toBe(weak.result.weak[0]);
    expect(strong.result.weak).toEqual([]);
    expect(strong.result.tutorId).toBe("leonhard-euler");
  });
  it("seeds missed topics below START_MASTERY and focuses on the weakest", () => {
    let n = 0;
    const r = drive("cs", () => n++ % 2 === 0).result;
    const min = Math.min(...r.seeds.map((s) => s.mastery));
    expect(r.seeds[0].mastery).toBe(min);
    for (const t of r.weak) expect(r.seeds.find((s) => s.topic === t)!.mastery).toBeLessThan(START_MASTERY);
    expect(r.lessonPrompt.length).toBeLessThanOrEqual(300);
    expect(r.lessonPrompt).toContain(r.focus);
  });
});

describe("lessonPrompt", () => {
  it("mentions the exam when there is one", () => {
    expect(lessonPrompt("vectors", "intermediate", { goal: "exam", exam: "a-level" })).toContain("A-levels");
    expect(lessonPrompt("vectors", "beginner", { goal: "curious" })).not.toContain("preparing");
  });
});

describe("I don't know", () => {
  it("is accepted as −1 and scored wrong", () => {
    const first = runStep({ subject: "chemistry", answers: [] });
    if ("error" in first || first.done) throw new Error();
    const s = runStep({ subject: "chemistry", answers: [{ id: first.item.id, choice: -1 }] });
    if ("error" in s) throw new Error(s.error);
    expect(s.last?.correct).toBe(false);
    expect(StepInput.safeParse({ subject: "math", answers: [{ id: "m-log", choice: -2 }] }).success).toBe(
      false,
    );
  });
});
