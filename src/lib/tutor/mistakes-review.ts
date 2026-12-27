import "server-only";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { anthropic, FAST_MODEL } from "@/lib/llm";
import type { MistakeRow } from "./mistakes-core";
import {
  buildReviewItems,
  ReviewQuestionSchema,
  type ReviewDraft,
  type ReviewItem,
} from "./mistakes-review-core";
import { calculate } from "./tools";

const SYSTEM = `You write review questions for a student's mistake notebook (maths, physics, chemistry, computer science).
For each past mistake, write ONE new multiple-choice question that tests the same idea, with different numbers or wording, so the student can't just remember the old answer.
- 4 options; the wrong options should be the mistakes students really make, including the one this student made.
- Exactly one right option. Keep options short.
- If the right option is a number, give check_expression: plain arithmetic that evaluates to it (e.g. "20^2/(2*9.8)"). Otherwise null.
- Use LaTeX inside \\( \\) for maths. No answer hints in the question.`;

/** Calculator for the review checks: a number, or null if it isn't one. */
function evaluateNumber(expression: string): number | null {
  const r = calculate({ expression });
  if (r.isError) return null;
  const n = Number(r.content);
  return Number.isFinite(n) ? n : null;
}

/**
 * Review items for up to three due mistakes. Uses the fast model; if it is unavailable or
 * fails, every item falls back to its original question as a self-check card.
 */
export async function reviewItems(mistakes: MistakeRow[]): Promise<ReviewItem[]> {
  const picked = mistakes.slice(0, 3);
  if (!picked.length) return [];
  let drafts: ReviewDraft[] = [];
  const api = anthropic();
  if (api) {
    try {
      const res = await api.beta.messages.parse(
        {
          model: FAST_MODEL,
          max_tokens: 3000,
          output_config: { format: betaZodOutputFormat(ReviewQuestionSchema) },
          system: SYSTEM,
          messages: [
            {
              role: "user",
              content: `Past mistakes:\n<mistakes>\n${picked
                .map(
                  (m) =>
                    `id ${m.id} · ${m.subject} · ${m.topic}\nQuestion: ${m.question}\n${m.wrong ? `Student answered: ${m.wrong}\n` : ""}Right: ${m.correct}`,
                )
                .join("\n\n")}\n</mistakes>\nWrite one review question per id.`,
            },
          ],
        },
        { signal: AbortSignal.timeout(20_000) },
      );
      if (res.stop_reason === "end_turn" && res.parsed_output) drafts = res.parsed_output.questions;
    } catch (e) {
      console.error("mistake review:", e instanceof Error ? e.message : e);
    }
  }
  return buildReviewItems(picked, drafts, evaluateNumber);
}
