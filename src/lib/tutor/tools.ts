import type Anthropic from "@anthropic-ai/sdk";
import { all, create } from "mathjs";
import katex from "katex";
import { z } from "zod";
import { CONSTANTS, ELEMENTS, findConstant, findElement } from "./constants";

/**
 * Tools a STEM tutor can call to check itself before it answers (calculator,
 * reference data). They run on our server, take small inputs, and never run
 * user code: mathjs evaluates expressions in its own parser, with every
 * function that could change the parser or allocate huge structures disabled.
 */

// ───────────── safe mathjs instance ─────────────

const math = create(all, { number: "number", precision: 64 });
const evaluate = math.evaluate.bind(math);
const simplify = math.simplify.bind(math);
const derivative = math.derivative.bind(math);
const format = math.format.bind(math);
const disabled = (name: string) => () => {
  throw new Error(`${name} is not available`);
};
// Per the mathjs security guide: remove functions that redefine the parser,
// and block ones that can allocate very large matrices or strings.
math.import(
  Object.fromEntries(
    [
      "import",
      "createUnit",
      "evaluate",
      "parse",
      "simplify",
      "derivative",
      "compile",
      "reviver",
      "resolve",
      "range",
      "ones",
      "zeros",
      "identity",
      "matrixFromFunction",
      "matrixFromRows",
      "matrixFromColumns",
      "random",
      "randomInt",
      "pickRandom",
      "print",
      "format",
    ].map((n) => [n, disabled(n)]),
  ),
  { override: true },
);

const MAX_EXPRESSION = 300;

const CalculateInput = z.object({
  expression: z.string().min(1).max(MAX_EXPRESSION),
  mode: z.enum(["evaluate", "simplify", "derivative"]).default("evaluate"),
  variable: z
    .string()
    .regex(/^[a-zA-Z]\w{0,9}$/)
    .optional(),
});

function formatValue(v: unknown): string {
  // `format` is disabled inside expressions; this is the original, bound before that.
  return format(v as never, { precision: 10, lowerExp: -6, upperExp: 9 });
}

export function calculate(raw: unknown): ToolResult {
  const parsed = CalculateInput.safeParse(raw);
  if (!parsed.success) return { content: `Invalid input: ${parsed.error.issues[0]?.message}`, isError: true };
  const { expression, mode, variable } = parsed.data;
  try {
    if (mode === "simplify") return { content: simplify(expression).toString() };
    if (mode === "derivative") return { content: derivative(expression, variable ?? "x").toString() };
    const value = evaluate(expression);
    if (typeof value === "function") return { content: "That is a function, not a value.", isError: true };
    return { content: formatValue(value) };
  } catch (e) {
    return { content: `Could not compute: ${(e as Error).message}`, isError: true };
  }
}

const LookupInput = z.object({ name: z.string().min(1).max(60) });

export function lookupConstant(raw: unknown): ToolResult {
  const parsed = LookupInput.safeParse(raw);
  if (!parsed.success) return { content: "Give the name or symbol to look up.", isError: true };
  const { name } = parsed.data;
  // An exact element symbol wins ("K" is potassium, "k" is Boltzmann; "F" is fluorine).
  const exactElement = ELEMENTS.find((e) => e.symbol === name.trim());
  const c = exactElement ? undefined : findConstant(name);
  if (c) return { content: `${c.name} (${c.symbol}) = ${c.value} ${c.unit}${c.note ? ` — ${c.note}` : ""}` };
  const el = exactElement ?? findElement(name);
  if (el)
    return {
      content: `${el.name} (${el.symbol}): atomic number ${el.z}, standard atomic weight ${el.mass} g/mol${
        el.electronegativity !== undefined ? `, electronegativity ${el.electronegativity} (Pauling)` : ""
      }, group ${el.group ?? "—"}, period ${el.period}.`,
    };
  return {
    content: `Not found. Known constants: ${CONSTANTS.map((k) => k.symbol).join(", ")}; elements H–Cs plus Pt, Au, Hg, Pb, Rn, Ra, U by name or symbol.`,
    isError: true,
  };
}

// ───────────── plot ─────────────

const PlotInput = z.object({
  expression: z.string().min(1).max(MAX_EXPRESSION),
  x_min: z.number().finite().default(-10),
  x_max: z.number().finite().default(10),
  label: z.string().max(60).optional(),
});

export const PLOT_SAMPLES = 81;
export type PlotData = {
  kind: "plot";
  expression: string;
  label?: string;
  points: [number, number | null][];
};

/** Samples y = f(x) for the chat to draw, and tells the model what the graph shows. */
export function plotFunction(raw: unknown): ToolResult {
  const parsed = PlotInput.safeParse(raw);
  if (!parsed.success) return { content: `Invalid input: ${parsed.error.issues[0]?.message}`, isError: true };
  const { expression, label } = parsed.data;
  let { x_min, x_max } = parsed.data;
  if (x_min > x_max) [x_min, x_max] = [x_max, x_min];
  if (x_max - x_min < 1e-9 || x_max - x_min > 1e6)
    return { content: "Use an x range wider than 0 and at most 1,000,000.", isError: true };
  const points: [number, number | null][] = [];
  try {
    for (let i = 0; i < PLOT_SAMPLES; i++) {
      const x = x_min + ((x_max - x_min) * i) / (PLOT_SAMPLES - 1);
      const y = evaluate(expression, { x });
      if (typeof y !== "number")
        return { content: "The expression must give a number for each x.", isError: true };
      points.push([round(x), Number.isFinite(y) ? round(y) : null]);
    }
  } catch (e) {
    return { content: `Could not plot: ${(e as Error).message}`, isError: true };
  }
  const ys = points.map((p) => p[1]).filter((y): y is number => y !== null);
  if (!ys.length) return { content: "The function is undefined everywhere on that range.", isError: true };
  // Sign changes between neighbouring samples bracket the roots.
  const roots: number[] = [];
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    if (y0 === null || y1 === null) continue;
    if (y0 === 0) roots.push(x0);
    else if (y0 * y1 < 0) roots.push(round(x0 - (y0 * (x1 - x0)) / (y1 - y0)));
  }
  const gaps = points.some((p) => p[1] === null)
    ? " It is undefined at some sampled x (gaps in the graph)."
    : "";
  return {
    content:
      `Graph of y = ${expression} for x in [${x_min}, ${x_max}] is shown to the learner. ` +
      `y ranges from about ${round(Math.min(...ys))} to ${round(Math.max(...ys))}. ` +
      (roots.length
        ? `Crosses y = 0 near x ≈ ${[...new Set(roots)].slice(0, 6).join(", ")}.`
        : "No sign change on this range.") +
      gaps +
      " Refer to the graph in your reply; don't describe it point by point.",
    data: { kind: "plot", expression, label, points } satisfies PlotData,
  };
}

const round = (n: number) => Number(n.toPrecision(6));

// ───────────── quiz ─────────────

const QuizInput = z
  .object({
    question: z.string().min(5).max(400),
    options: z.array(z.string().min(1).max(160)).min(2).max(5),
    answer_index: z.number().int().min(0),
    explanation: z.string().min(5).max(600),
  })
  .refine((q) => q.answer_index < q.options.length, "answer_index must point at one of the options")
  .refine(
    (q) => new Set(q.options.map((o) => o.trim().toLowerCase())).size === q.options.length,
    "options must differ",
  );

export type QuizData = {
  kind: "quiz";
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

/** Shows the learner a tappable multiple-choice card; the answer stays hidden until they pick. */
export function makeQuiz(raw: unknown): ToolResult {
  const parsed = QuizInput.safeParse(raw);
  if (!parsed.success) return { content: `Invalid quiz: ${parsed.error.issues[0]?.message}`, isError: true };
  const q = parsed.data;
  return {
    content:
      "Quiz card shown to the learner with the options; the answer and explanation are hidden until they tap one. " +
      "Don't repeat the options or reveal the answer in your text: one short line inviting them to try is enough.",
    data: {
      kind: "quiz",
      question: q.question,
      options: q.options,
      answerIndex: q.answer_index,
      explanation: q.explanation,
    } satisfies QuizData,
  };
}

// ───────────── worked steps (whiteboard) ─────────────

export const MAX_STEPS = 10;
const StepInput = z.object({
  text: z.string().trim().min(1).max(240),
  tex: z.string().trim().max(300).optional(),
});
const StepsInput = z.object({
  title: z.string().trim().min(3).max(120),
  steps: z.array(StepInput).min(2).max(MAX_STEPS),
  answer: z.string().trim().max(160).optional(),
});

export type StepsData = {
  kind: "steps";
  title: string;
  steps: { text: string; tex?: string }[];
  answer?: string;
};

/** The first TeX string KaTeX can't parse, with its error, or null when all parse. */
export function badTex(texs: (string | undefined)[]): { index: number; error: string } | null {
  for (const [i, t] of texs.entries()) {
    if (!t) continue;
    try {
      katex.renderToString(t, { throwOnError: true, strict: "ignore" });
    } catch (e) {
      return { index: i, error: e instanceof Error ? e.message.slice(0, 160) : "invalid TeX" };
    }
  }
  return null;
}

/** Shows a worked solution on a whiteboard card, revealed one step at a time; the learner can ask "why?" per step. */
export function showSteps(raw: unknown): ToolResult {
  const parsed = StepsInput.safeParse(raw);
  if (!parsed.success) {
    const i = parsed.error.issues[0];
    return { content: `Invalid steps (${i?.path.join(".") || "input"}): ${i?.message}`, isError: true };
  }
  const { title, steps, answer } = parsed.data;
  const bad = badTex(steps.map((s) => s.tex?.replace(/^\$+|\$+$/g, "")));
  if (bad)
    return {
      content: `Step ${bad.index + 1} has TeX that doesn't render: ${bad.error}. Fix it and call again.`,
      isError: true,
    };
  const clean = steps.map((s) => {
    const tex = s.tex?.replace(/^\$+|\$+$/g, "").trim();
    return tex ? { text: s.text, tex } : { text: s.text };
  });
  return {
    content:
      `Whiteboard shown with ${clean.length} steps, revealed one by one; the learner can tap "Why?" on any step. ` +
      "Don't repeat the steps in your text: add at most two short lines (what to notice, or a question to try next).",
    data: { kind: "steps", title, steps: clean, ...(answer ? { answer } : {}) } satisfies StepsData,
  };
}

// ───────────── tool definitions for the API ─────────────

/** `data` is for the chat UI only (a graph to draw, a quiz card); the model sees `content`. */
export type ToolResult = { content: string; isError?: boolean; data?: PlotData | QuizData | StepsData };
export type ToolEvent = {
  name: string;
  input: unknown;
  output: string;
  isError: boolean;
  data?: PlotData | QuizData | StepsData;
};

export const TUTOR_TOOLS: Anthropic.Tool[] = [
  {
    name: "calculate",
    description:
      "Exact calculator (mathjs). Use it to check any arithmetic, algebra or unit conversion before you state a number. " +
      "mode=evaluate (default) computes a value and supports units, e.g. '9.81 m/s^2 * 3 s to km/h', 'sqrt(2)^2', 'det([1,2;3,4])', 'log(8, 2)'. " +
      "mode=simplify simplifies an algebraic expression, e.g. '2x + 3x - x^2/x'. " +
      "mode=derivative differentiates with respect to `variable` (default x), e.g. 'x^3 + sin(x)'. " +
      "Write multiplication explicitly when unsure. Returns the result as text.",
    eager_input_streaming: true,
    input_schema: {
      type: "object",
      properties: {
        expression: { type: "string", description: "The expression, at most 300 characters." },
        mode: { type: "string", enum: ["evaluate", "simplify", "derivative"] },
        variable: { type: "string", description: "Variable to differentiate by (derivative mode)." },
      },
      required: ["expression"],
    },
  },
  {
    name: "lookup_constant",
    description:
      "Look up an accepted value: a physical constant (speed of light, Planck, Avogadro, gas constant, g, elementary charge, ...) " +
      "by name or symbol, or a chemical element by name or symbol (atomic number, atomic weight, electronegativity, group, period). " +
      "Use it instead of quoting values from memory.",
    eager_input_streaming: true,
    input_schema: {
      type: "object",
      properties: { name: { type: "string", description: "e.g. 'Planck constant', 'R', 'Fe', 'sodium'." } },
      required: ["name"],
    },
  },
  {
    name: "plot_function",
    description:
      "Draw a graph of y = f(x) for the learner, right in the chat. Use it when a picture helps: the shape of a function, roots, " +
      "asymptotes, growth, a physics relation like height vs time. The expression uses x as the variable (mathjs syntax, e.g. " +
      "'x^2 - 4', 'sin(x)/x', '20*x - 4.9*x^2'). Returns what the graph shows (range, where it crosses zero).",
    eager_input_streaming: true,
    input_schema: {
      type: "object",
      properties: {
        expression: { type: "string", description: "f(x), at most 300 characters." },
        x_min: { type: "number", description: "Left end of the x range (default -10)." },
        x_max: { type: "number", description: "Right end of the x range (default 10)." },
        label: { type: "string", description: "Short caption, e.g. 'Height of the ball (m) vs time (s)'." },
      },
      required: ["expression"],
    },
  },
  {
    name: "make_quiz",
    description:
      "Show the learner one multiple-choice question as a card they tap to answer. Use it to check understanding after you " +
      "explain something, or when the lesson plan says to practise. Exactly one option is correct; make the wrong options " +
      "common mistakes. Check the correct answer with `calculate` first when it involves a number.",
    eager_input_streaming: true,
    input_schema: {
      type: "object",
      properties: {
        question: { type: "string" },
        options: { type: "array", items: { type: "string" }, description: "2–5 options." },
        answer_index: { type: "integer", description: "0-based index of the correct option." },
        explanation: { type: "string", description: "Why the answer is right, shown after they pick." },
      },
      required: ["question", "options", "answer_index", "explanation"],
    },
  },
  {
    name: "show_steps",
    description:
      'Show a worked solution on a whiteboard card, drawn one step at a time; the learner can tap "Why?" on any step to ask about it. ' +
      "Use it for a worked example AFTER the learner has tried, or when they ask to see a full method on a non-homework example. " +
      "Never use it to hand over a homework answer: for homework show only the steps the hint level allows, and stop before the line that gives the answer. " +
      "Each step: one short sentence in `text` plus the maths for that step in `tex` (LaTeX without $ signs). Check every number with `calculate` first.",
    eager_input_streaming: true,
    input_schema: {
      type: "object",
      properties: {
        title: { type: "string", description: "What is being solved, e.g. 'Differentiate x^2 sin x'." },
        steps: {
          type: "array",
          description: "2–10 steps, in order.",
          items: {
            type: "object",
            properties: {
              text: { type: "string", description: "One short sentence: what this step does and why." },
              tex: { type: "string", description: "The maths for this step, LaTeX without $ (optional)." },
            },
            required: ["text"],
          },
        },
        answer: { type: "string", description: "The final result, shown at the end (omit for homework)." },
      },
      required: ["title", "steps"],
    },
  },
];

export async function runTutorTool(name: string, input: unknown): Promise<ToolResult> {
  if (name === "calculate") return calculate(input);
  if (name === "lookup_constant") return lookupConstant(input);
  if (name === "plot_function") return plotFunction(input);
  if (name === "make_quiz") return makeQuiz(input);
  if (name === "show_steps") return showSteps(input);
  return { content: `Unknown tool: ${name}`, isError: true };
}

/** Short label for the UI ("checked 9.81*3 = 29.43"). */
export function describeToolEvent(ev: ToolEvent): string {
  const input = (ev.input ?? {}) as { expression?: string; name?: string; mode?: string };
  if (ev.name === "calculate") {
    const verb =
      input.mode === "simplify"
        ? "simplified"
        : input.mode === "derivative"
          ? "differentiated"
          : "calculated";
    return ev.isError
      ? `tried to calculate ${input.expression ?? ""}`
      : `${verb} ${input.expression} → ${ev.output}`;
  }
  if (ev.name === "lookup_constant") return ev.isError ? `looked up ${input.name}` : `looked up ${ev.output}`;
  if (ev.name === "plot_function")
    return ev.isError ? `tried to plot ${input.expression ?? ""}` : `plotted y = ${input.expression}`;
  if (ev.name === "make_quiz") return ev.isError ? "tried to make a quiz" : "made a quiz";
  if (ev.name === "show_steps")
    return ev.isError ? "tried to draw the steps" : "drew the steps on the whiteboard";
  return ev.name;
}

export const tutorToolkit = { defs: TUTOR_TOOLS, run: runTutorTool };
export type Toolkit = typeof tutorToolkit;
