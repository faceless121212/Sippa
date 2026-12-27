import { z } from "zod";
import { calculate } from "@/lib/tutor/tools";

/**
 * Practice-paper data. The full paper (answers, mark schemes, worked methods) stays on the
 * server in exam_attempts.paper; the browser only ever gets clientPaper() until the paper
 * is submitted.
 */

export const SchemePoint = z.object({
  point: z.string().min(1).max(400),
  marks: z.number().int().min(1).max(4),
  /** Words that show the point was made; used when the AI marker is off. */
  keywords: z.array(z.string().max(60)).max(8).default([]),
});
export type SchemePoint = z.infer<typeof SchemePoint>;

const QuestionBase = z.object({
  id: z.string().regex(/^q\d{1,2}$/),
  topic: z.string().min(1).max(80),
  stem: z.string().min(5).max(1500),
  /** Worked method shown after marking. */
  method: z.string().min(1).max(1500),
});

export const McqQuestion = QuestionBase.extend({
  kind: z.literal("mcq"),
  marks: z.literal(1),
  choices: z.array(z.string().min(1).max(200)).length(4),
  answer: z.number().int().min(0).max(3),
});
export const NumericQuestion = QuestionBase.extend({
  kind: z.literal("numeric"),
  marks: z.number().int().min(1).max(4),
  /** Verified value (recomputed with the calculator). */
  value: z.number().finite(),
  /** Relative tolerance, percent. */
  tolerance: z.number().min(0.1).max(10).default(2),
  unit: z.string().max(30).default(""),
  /** The answer as it should be written ("0.117", "3000 N"). */
  display: z.string().min(1).max(80),
  scheme: z.array(SchemePoint).min(1).max(4),
});
export const WrittenQuestion = QuestionBase.extend({
  kind: z.literal("written"),
  marks: z.number().int().min(1).max(6),
  scheme: z.array(SchemePoint).min(1).max(6),
});
export const Question = z.discriminatedUnion("kind", [McqQuestion, NumericQuestion, WrittenQuestion]);
export type Question = z.infer<typeof Question>;

export const Paper = z.object({
  exam: z.string(),
  source: z.enum(["ai", "fallback", "mixed"]),
  questions: z.array(Question).min(1).max(12),
});
export type Paper = z.infer<typeof Paper>;

/** What the browser sees before submitting: no answers, schemes or methods. */
export type ClientQuestion = {
  id: string;
  topic: string;
  kind: Question["kind"];
  marks: number;
  stem: string;
  choices?: string[];
  unit?: string;
};

export function clientPaper(paper: Paper): ClientQuestion[] {
  return paper.questions.map((q) => ({
    id: q.id,
    topic: q.topic,
    kind: q.kind,
    marks: q.marks,
    stem: q.stem,
    ...(q.kind === "mcq" ? { choices: q.choices } : {}),
    ...(q.kind === "numeric" && q.unit ? { unit: q.unit } : {}),
  }));
}

export const Answer = z.object({
  choice: z.number().int().min(0).max(3).optional(),
  text: z.string().max(2000).optional(),
  dontKnow: z.boolean().optional(),
});
export type Answer = z.infer<typeof Answer>;
export const Answers = z.record(z.string().regex(/^q\d{1,2}$/), Answer);
export type Answers = z.infer<typeof Answers>;

export const totalMarks = (paper: Paper) => paper.questions.reduce((n, q) => n + q.marks, 0);

// ───────────── numbers ─────────────

const SUPERSCRIPT: Record<string, string> = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁻": "-",
  "⁺": "+",
};

/**
 * Reads the number a student (or a choice) wrote: "20.4 m", "3.3 × 10⁻¹⁹ J", "3.3e-19",
 * "1.2x10^4", "1,200", "−5", "\frac{1}{2}", "1/2". Null when there is no number.
 */
export function parseNumber(raw: string): number | null {
  let s = raw
    .replace(/\$/g, "")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m) => "^" + [...m].map((c) => SUPERSCRIPT[c]).join(""))
    .replace(/[−–]/g, "-")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
    .replace(/\\times|×|·/g, "*")
    .replace(/(\d),(\d{3})(?!\d)/g, "$1$2")
    .trim();
  // "1.2 x 10^4" / "1.2 * 10^4" → scientific notation
  s = s.replace(/(-?\d*\.?\d+)\s*[x*]\s*10\s*\^\s*\(?\s*([+-]?\d+)\s*\)?/gi, "$1e$2");
  const frac = s.match(/^\(?\s*(-?\d+(?:\.\d+)?)\s*\)?\s*\/\s*\(?\s*(-?\d+(?:\.\d+)?)\s*\)?/);
  if (frac) {
    const d = Number(frac[2]);
    return d === 0 ? null : Number(frac[1]) / d;
  }
  const m = s.match(/-?\d*\.?\d+(?:e[+-]?\d+)?/i);
  if (!m) return null;
  const n = Number(m[0]);
  return Number.isFinite(n) ? n : null;
}

/** True when `got` is within `tolerancePct` percent of `want` (absolute 1e-9 near zero). */
export function closeEnough(got: number, want: number, tolerancePct = 2): boolean {
  if (want === 0) return Math.abs(got) < 1e-9;
  return Math.abs(got - want) / Math.abs(want) <= tolerancePct / 100;
}

/** Evaluates a mathjs expression with the tutor's sandboxed calculator. Null on error. */
export function compute(expression: string): number | null {
  const r = calculate({ expression });
  if (r.isError) return null;
  const n = Number(r.content);
  return Number.isFinite(n) ? n : parseNumber(r.content);
}

/** Shuffles an MCQ's choices so the right answer isn't always in the same place. */
export function shuffleChoices<T extends { choices: string[]; answer: number }>(q: T, rand = Math.random): T {
  const order = [0, 1, 2, 3];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...q, choices: order.map((i) => q.choices[i]), answer: order.indexOf(q.answer) };
}
