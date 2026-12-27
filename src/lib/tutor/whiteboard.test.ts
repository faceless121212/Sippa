import { describe, expect, it } from "vitest";
import { shouldVerify, toolLogForChecker, type LessonPlan } from "./harness-core";
import { badTex, describeToolEvent, MAX_STEPS, runTutorTool, showSteps, type StepsData } from "./tools";
import { stepsAsText, whyStepMessage } from "./whiteboard";

const good = {
  title: "Differentiate x^2 sin x",
  steps: [
    { text: "Use the product rule.", tex: "(uv)' = u'v + uv'" },
    { text: "Here u = x^2 and v = sin x.", tex: "u' = 2x,\\quad v' = \\cos x" },
    { text: "Put it together.", tex: "$2x\\sin x + x^2\\cos x$" },
  ],
  answer: "2x sin x + x² cos x",
};

describe("show_steps", () => {
  it("returns a whiteboard card and tells the model not to repeat the steps", () => {
    const r = showSteps(good);
    expect(r.isError).toBeFalsy();
    expect(r.content).toContain("3 steps");
    expect(r.content).toMatch(/Don't repeat the steps/);
    const d = r.data as StepsData;
    expect(d.kind).toBe("steps");
    expect(d.title).toBe(good.title);
    expect(d.steps).toHaveLength(3);
    expect(d.answer).toBe(good.answer);
    // $ delimiters the model adds are stripped; KaTeX gets bare TeX.
    expect(d.steps[2].tex).toBe("2x\\sin x + x^2\\cos x");
  });

  it("keeps steps without TeX and omits a missing answer", () => {
    const r = showSteps({
      title: "Plan it",
      steps: [{ text: "Read the question." }, { text: "List what you know." }],
    });
    const d = r.data as StepsData;
    expect(d.steps[0]).toEqual({ text: "Read the question." });
    expect("answer" in d).toBe(false);
  });

  it("rejects TeX that KaTeX can't parse, naming the step", () => {
    const r = showSteps({ ...good, steps: [good.steps[0], { text: "Broken", tex: "\\frac{1}{" }] });
    expect(r.isError).toBe(true);
    expect(r.content).toMatch(/^Step 2 has TeX/);
    expect(r.data).toBeUndefined();
  });

  it("needs 2 to 10 steps and a title", () => {
    expect(showSteps({ ...good, steps: [good.steps[0]] }).isError).toBe(true);
    const many = Array.from({ length: MAX_STEPS + 1 }, (_, i) => ({ text: `Step ${i}` }));
    expect(showSteps({ ...good, steps: many }).isError).toBe(true);
    expect(showSteps({ ...good, steps: many.slice(0, MAX_STEPS) }).isError).toBeFalsy();
    expect(showSteps({ steps: good.steps }).isError).toBe(true);
    expect(showSteps({ ...good, steps: [{ text: "" }, { text: "x" }] }).isError).toBe(true);
  });

  it("is routed and labelled like the other tools", async () => {
    expect((await runTutorTool("show_steps", good)).data?.kind).toBe("steps");
    expect(describeToolEvent({ name: "show_steps", input: good, output: "", isError: false })).toBe(
      "drew the steps on the whiteboard",
    );
  });

  it("badTex finds the first unparsable string and skips empty ones", () => {
    expect(badTex(["x^2", undefined, "\\sqrt{2}"])).toBeNull();
    expect(badTex(["x^2", "\\left(", "\\frac{"])?.index).toBe(1);
  });
});

describe("whiteboard helpers", () => {
  const d = showSteps(good).data as StepsData;

  it("quotes the step's TeX in the Why? message", () => {
    expect(whyStepMessage(d, 0)).toBe(`Why step 1: "$(uv)' = u'v + uv'$"?`);
  });

  it("falls back to the sentence when the TeX is long, and never cuts TeX", () => {
    const long = { ...d, steps: [{ text: "Expand the bracket.", tex: "x".repeat(120) }] };
    expect(whyStepMessage(long, 0)).toBe('Why step 1: "Expand the bracket."?');
    const both = { ...d, steps: [{ text: "y".repeat(200), tex: "x".repeat(120) }] };
    const msg = whyStepMessage(both, 0);
    expect(msg).toMatch(/…"\?$/);
    expect(msg).not.toContain("x");
    expect(whyStepMessage(d, 9)).toBe("Why does that step work?");
  });

  it("stepsAsText lists every step and the answer", () => {
    const t = stepsAsText(d);
    expect(t).toContain("[Whiteboard: Differentiate x^2 sin x]");
    expect(t).toContain("3. Put it together. $2x\\sin x + x^2\\cos x$");
    expect(t).toContain("Answer: 2x sin x + x² cos x");
  });
});

describe("whiteboard in the harness", () => {
  it("shows every step and the answer to the checker", () => {
    const r = showSteps(good);
    const log = toolLogForChecker([
      { name: "show_steps", input: good, output: r.content, isError: false, data: r.data },
    ]);
    expect(log).toContain("show_steps (whiteboard shown to the learner");
    expect(log).toContain("2. Here u = x^2 and v = sin x.  [u' = 2x,\\quad v' = \\cos x]");
    expect(log).toContain("Answer shown: 2x sin x + x² cos x");
  });

  it("always verifies a reply the planner expects to use the whiteboard", () => {
    const plan: LessonPlan = {
      intent: "explain",
      topic: "product rule",
      goal: "Differentiate a product.",
      steps: ["Show a worked example."],
      watch_for: [],
      tools: ["show_steps"],
      verify: false,
      homework: false,
      ladder_step: 0,
    };
    expect(shouldVerify(plan, "show me")).toBe(true);
    expect(shouldVerify({ ...plan, tools: [] }, "show me")).toBe(false);
  });
});
