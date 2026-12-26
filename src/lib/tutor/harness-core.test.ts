import { describe, expect, it } from "vitest";
import {
  CHECK_TOOLS,
  CheckResultSchema,
  LessonPlanSchema,
  planBlock,
  shouldVerify,
  toolLogForChecker,
  transcriptForPlanner,
  type LessonPlan,
} from "./harness-core";
import { makeQuiz, plotFunction, type PlotData, type QuizData } from "./tools";

const plan: LessonPlan = {
  intent: "practice",
  topic: "chain rule",
  goal: "Differentiate a composite function on their own.",
  steps: ["Ask for the inner function", "Give a hint", "Quiz them", "Recap", "Too many"],
  watch_for: ["forgets the inner derivative"],
  tools: ["make_quiz", "calculate", "make_quiz"],
  verify: true,
};

describe("routing", () => {
  it("verifies what the planner marks, never chat", () => {
    expect(shouldVerify(plan, "hi")).toBe(true);
    expect(shouldVerify({ ...plan, verify: false }, "2+2")).toBe(false);
    expect(shouldVerify({ ...plan, intent: "chat" }, "2+2")).toBe(false);
  });
  it("falls back to a quantitative check without a plan", () => {
    expect(shouldVerify(null, "what is 12 * 7?")).toBe(true);
    expect(shouldVerify(null, "Solve for x please")).toBe(true);
    expect(shouldVerify(null, "hello, who are you?")).toBe(false);
  });
});

describe("planBlock", () => {
  it("caps steps at four, dedupes tools and keeps misconceptions", () => {
    const b = planBlock(plan);
    expect(b).toContain("Intent: practice · Topic: chain rule");
    expect(b).toContain("4. Recap");
    expect(b).not.toContain("Too many");
    expect(b).toContain("Tools that fit: make_quiz, calculate");
    expect(b).toContain("Watch for: forgets the inner derivative");
    expect(b).toMatch(/never mention it/);
  });
});

describe("schemas", () => {
  it("accept well-formed planner and checker output", () => {
    expect(LessonPlanSchema.safeParse(plan).success).toBe(true);
    expect(
      CheckResultSchema.safeParse({ verdict: "pass", issues: [], revised_reply: null, quiz_ok: null })
        .success,
    ).toBe(true);
    expect(LessonPlanSchema.safeParse({ ...plan, intent: "flirt" }).success).toBe(false);
  });
  it("gives the checker only the verification tools", () => {
    expect(CHECK_TOOLS.map((t) => t.name)).toEqual(["calculate", "lookup_constant"]);
  });
});

describe("transcripts", () => {
  it("labels turns, keeps the last ones and clips long text", () => {
    const t = transcriptForPlanner(
      [
        { role: "assistant", content: "Welcome!" },
        { role: "user", content: [{ type: "text", text: "x".repeat(2000) }] },
      ],
      8,
      100,
    );
    expect(t).toMatch(/^Tutor: Welcome!/);
    expect(t).toContain(`Learner: ${"x".repeat(100)}…`);
  });
  it("shows quiz answers to the checker", () => {
    const quiz = makeQuiz({
      question: "d/dx x^2?",
      options: ["x", "2x"],
      answer_index: 1,
      explanation: "Power rule.",
    });
    const log = toolLogForChecker([
      { name: "calculate", input: { expression: "2+2" }, output: "4", isError: false },
      { name: "make_quiz", input: {}, output: quiz.content, isError: false, data: quiz.data },
    ]);
    expect(log).toContain('calculate({"expression":"2+2"}) → 4');
    expect(log).toContain("* B. 2x");
    expect(toolLogForChecker([])).toBe("(no tool calls)");
  });
});

describe("plot_function", () => {
  it("samples the curve and finds roots", () => {
    const r = plotFunction({ expression: "x^2 - 4", x_min: -5, x_max: 5 });
    expect(r.isError).toBeFalsy();
    const d = r.data as PlotData;
    expect(d.points).toHaveLength(81);
    expect(r.content).toMatch(/x ≈ -2, 2/);
  });
  it("leaves gaps where the function is undefined and swaps a reversed range", () => {
    const r = plotFunction({ expression: "1/x", x_min: 1, x_max: -1 });
    const d = r.data as PlotData;
    expect(d.points[0][0]).toBe(-1);
    expect(d.points.some((p) => p[1] === null)).toBe(true);
  });
  it("rejects bad input", () => {
    expect(plotFunction({ expression: "x", x_min: 0, x_max: 0 }).isError).toBe(true);
    expect(plotFunction({ expression: "[1,2]" }).isError).toBe(true);
    expect(plotFunction({}).isError).toBe(true);
  });
});

describe("make_quiz", () => {
  it("hides the answer from the model's text but keeps it for the card", () => {
    const r = makeQuiz({
      question: "2 + 2 = ?",
      options: ["3", "4", "5"],
      answer_index: 1,
      explanation: "Count up.",
    });
    expect((r.data as QuizData).answerIndex).toBe(1);
    expect(r.content).not.toContain("4");
  });
  it("rejects an answer index out of range and duplicate options", () => {
    expect(
      makeQuiz({ question: "Pick one", options: ["a", "b"], answer_index: 2, explanation: "Because." })
        .isError,
    ).toBe(true);
    expect(
      makeQuiz({ question: "Pick one", options: ["a", "A"], answer_index: 0, explanation: "Because." })
        .isError,
    ).toBe(true);
  });
});
