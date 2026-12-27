import { z } from "zod";
import type { MistakeRow } from "./mistakes-core";

/**
 * Review items for the mistake notebook (pure part). The fast model turns each due mistake
 * into a fresh, similar multiple-choice question; numbers are re-checked with the calculator
 * before the item is shown. Anything that fails a check falls back to the original question
 * as a self-check card (see the answer, then say whether you got it).
 */

export const ReviewQuestionSchema = z.object({
  questions: z.array(
    z.object({
      id: z.number().int().describe("The id of the mistake this question reviews."),
      question: z
        .string()
        .describe("A NEW question on the same idea, different numbers or wording. LaTeX in \\( \\)."),
      options: z.array(z.string()).describe("4 short options."),
      answer_index: z.number().int().describe("0-based index of the right option."),
      explanation: z.string().describe("One or two sentences: why it is right, naming the original mistake."),
      check_expression: z
        .string()
        .nullable()
        .describe(
          "When the right option is a number: a plain arithmetic expression (mathjs syntax, no variables) that evaluates to it. Null otherwise.",
        ),
    }),
  ),
});
export type ReviewDraft = z.infer<typeof ReviewQuestionSchema>["questions"][number];

export type ReviewItem =
  | {
      mode: "mcq";
      mistakeId: number;
      topic: string;
      question: string;
      options: string[];
      answerIndex: number;
      explanation: string;
    }
  | {
      mode: "self";
      mistakeId: number;
      topic: string;
      question: string;
      correct: string;
      wrong: string | null;
    };

/** The number in an option ("12", "12.5 m", "\\(3.2\\times10^4\\)"), or null. */
export function optionNumber(option: string): number | null {
  const t = option
    .replace(/\\[()[\]]|\$/g, "")
    .replace(/\\times\s*10\^\{?(-?\d+)\}?/g, "e$1")
    .replace(/,(?=\d{3}\b)/g, "")
    .trim();
  const m = t.match(/^[-+]?\d*\.?\d+(e[-+]?\d+)?/i);
  return m ? Number(m[0]) : null;
}

/** Relative closeness, so rounded answers (20.4 vs 20.408) still pass. */
export function close(a: number, b: number): boolean {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
  return Math.abs(a - b) <= Math.max(1e-9, 0.01 * Math.max(Math.abs(a), Math.abs(b)));
}

/**
 * Turns model drafts into review items, one per mistake, in the mistakes' order. A draft is
 * used only if it is well formed and, when it claims a numeric answer, `evaluate` (the
 * calculator) agrees; otherwise the original question comes back as a self-check card.
 */
export function buildReviewItems(
  mistakes: Pick<MistakeRow, "id" | "topic" | "question" | "correct" | "wrong">[],
  drafts: ReviewDraft[],
  evaluate: (expression: string) => number | null,
): ReviewItem[] {
  return mistakes.map((m) => {
    const d = drafts.find((x) => x.id === m.id);
    const fallback: ReviewItem = {
      mode: "self",
      mistakeId: m.id,
      topic: m.topic,
      question: m.question,
      correct: m.correct,
      wrong: m.wrong,
    };
    if (!d) return fallback;
    const options = d.options.map((o) => o.trim()).filter(Boolean);
    if (
      options.length < 2 ||
      options.length > 6 ||
      new Set(options).size !== options.length ||
      d.answer_index < 0 ||
      d.answer_index >= options.length ||
      d.question.trim().length < 5
    )
      return fallback;
    const claimed = optionNumber(options[d.answer_index]);
    if (d.check_expression) {
      const v = evaluate(d.check_expression);
      if (v === null || claimed === null || !close(v, claimed)) return fallback;
      // Another option equal to the answer would make two right choices.
      if (
        options.some((o, i) => i !== d.answer_index && optionNumber(o) !== null && close(optionNumber(o)!, v))
      )
        return fallback;
    }
    return {
      mode: "mcq",
      mistakeId: m.id,
      topic: m.topic,
      question: d.question.trim(),
      options,
      answerIndex: d.answer_index,
      explanation: d.explanation.trim(),
    };
  });
}
