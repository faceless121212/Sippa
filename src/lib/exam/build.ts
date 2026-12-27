import { z } from "zod";
import { BANK, type BankItem } from "./bank";
import type { ExamConfig } from "./exams";
import { closeEnough, compute, parseNumber, Question, shuffleChoices, type Paper } from "./paper";

/**
 * Turns generated or bank items into a verified Paper. Pure (no I/O), so the checks that keep
 * wrong answer keys away from students are unit-tested.
 */

/** What the model writes for one question (structured output). */
export const GeneratedQuestion = z.object({
  topic: z.string().describe("One of the exam's topics, exactly as listed."),
  kind: z.enum(["mcq", "numeric", "written"]),
  stem: z.string().describe("The question, exam style. Inline maths in $...$."),
  choices: z.array(z.string()).describe("MCQ: exactly 4 options. Otherwise empty."),
  correct_choice: z.number().int().describe("MCQ: index 0-3 of the right option. Otherwise -1."),
  final_answer: z.string().describe("The final answer as written in a mark scheme, with units."),
  numeric_expression: z
    .string()
    .describe(
      "If the answer is a number (numeric questions, and numeric MCQs): a mathjs expression that computes it from the given values in SI or the units of final_answer, e.g. 0.5*2*3^2. Otherwise empty.",
    ),
  unit: z.string().describe("Unit of a numeric answer, or empty."),
  marks: z.number().int().describe("MCQ: 1. Numeric: 1-3. Written: 2-4."),
  scheme: z
    .array(
      z.object({
        point: z.string(),
        marks: z.number().int(),
        keywords: z.array(z.string()).describe("2-5 short words or phrases that show this point was made."),
      }),
    )
    .describe("Mark scheme points; their marks add up to the question's marks. MCQ: empty."),
  method: z.string().describe("A short worked solution a student can learn from."),
});
export type GeneratedQuestion = z.infer<typeof GeneratedQuestion>;
export const GeneratedPaper = z.object({ questions: z.array(GeneratedQuestion) });

/**
 * Checks one generated question and returns it as a Question, or null when it must be dropped:
 * unknown topic, malformed MCQ, or a number that the calculator doesn't reproduce.
 */
export function verifyGenerated(
  g: GeneratedQuestion,
  id: string,
  topics: readonly string[],
): Question | null {
  const topic = topics.find((t) => t.toLowerCase() === g.topic.trim().toLowerCase());
  if (!topic) return null;
  const expr = g.numeric_expression.trim();
  const value = expr ? compute(expr) : null;
  if (expr && value === null) return null;

  if (g.kind === "mcq") {
    const choices = g.choices.map((c) => c.trim());
    if (choices.length !== 4 || new Set(choices).size !== 4) return null;
    if (g.correct_choice < 0 || g.correct_choice > 3) return null;
    if (value !== null) {
      const said = parseNumber(choices[g.correct_choice]);
      if (said === null || !closeEnough(said, value, 2.5)) return null;
    }
    const q = Question.safeParse({
      id,
      topic,
      kind: "mcq",
      marks: 1,
      stem: g.stem,
      choices,
      answer: g.correct_choice,
      method: g.method,
    });
    return q.success ? q.data : null;
  }

  const scheme = g.scheme
    .filter((s) => s.point.trim())
    .map((s) => ({
      point: s.point.trim(),
      marks: Math.max(1, Math.min(4, s.marks)),
      keywords: s.keywords.slice(0, 8),
    }));
  if (!scheme.length) return null;
  const marks = scheme.reduce((n, s) => n + s.marks, 0);

  if (g.kind === "numeric") {
    if (value === null) return null;
    const said = parseNumber(g.final_answer);
    if (said === null || !closeEnough(said, value, 2.5)) return null;
    const q = Question.safeParse({
      id,
      topic,
      kind: "numeric",
      marks: Math.min(4, marks),
      stem: g.stem,
      value,
      tolerance: 2,
      unit: g.unit.trim().slice(0, 30),
      display: g.final_answer.trim().slice(0, 80),
      scheme: scheme.slice(0, 4),
      method: g.method,
    });
    return q.success ? q.data : null;
  }
  const q = Question.safeParse({
    id,
    topic,
    kind: "written",
    marks: Math.min(6, marks),
    stem: g.stem,
    scheme: scheme.slice(0, 6),
    method: g.method,
  });
  return q.success ? q.data : null;
}

function fromBank(b: BankItem, id: string, rand: () => number): Question {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- drop the test-only field
  const { expression, ...rest } = b;
  const q = Question.parse({ ...rest, id });
  return q.kind === "mcq" ? shuffleChoices(q, rand) : q;
}

/** Bank questions for an exam, MCQs first, up to `count`, skipping stems already used. */
export function bankQuestions(
  examId: string,
  count: number,
  startId: number,
  usedStems: Set<string>,
  rand = Math.random,
): Question[] {
  const items = (BANK[examId] ?? []).filter((b) => !usedStems.has(b.stem));
  return items.slice(0, count).map((b, i) => fromBank(b, `q${startId + i}`, rand));
}

/** A whole paper from the bank (AI off, or generation failed). */
export function fallbackPaper(exam: ExamConfig, rand = Math.random): Paper {
  return {
    exam: exam.id,
    source: "fallback",
    questions: bankQuestions(exam.id, exam.questions, 1, new Set(), rand),
  };
}

/** Verified AI questions, numbered q1…, MCQs shuffled; topped up from the bank if too few survived. */
export function assemblePaper(exam: ExamConfig, generated: GeneratedQuestion[], rand = Math.random): Paper {
  const kept: Question[] = [];
  for (const g of generated) {
    if (kept.length >= exam.questions) break;
    const q = verifyGenerated(g, `q${kept.length + 1}`, exam.topics);
    if (q) kept.push(q.kind === "mcq" ? shuffleChoices(q, rand) : q);
  }
  if (kept.length >= exam.questions) return { exam: exam.id, source: "ai", questions: kept };
  const top = bankQuestions(
    exam.id,
    exam.questions - kept.length,
    kept.length + 1,
    new Set(kept.map((q) => q.stem)),
    rand,
  );
  return { exam: exam.id, source: kept.length ? "mixed" : "fallback", questions: [...kept, ...top] };
}
