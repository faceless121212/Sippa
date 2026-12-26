import type Anthropic from "@anthropic-ai/sdk";
import { all, create } from "mathjs";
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

// ───────────── tool definitions for the API ─────────────

export type ToolResult = { content: string; isError?: boolean };
export type ToolEvent = { name: string; input: unknown; output: string; isError: boolean };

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
];

export async function runTutorTool(name: string, input: unknown): Promise<ToolResult> {
  if (name === "calculate") return calculate(input);
  if (name === "lookup_constant") return lookupConstant(input);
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
  return ev.name;
}

export const tutorToolkit = { defs: TUTOR_TOOLS, run: runTutorTool };
export type Toolkit = typeof tutorToolkit;
