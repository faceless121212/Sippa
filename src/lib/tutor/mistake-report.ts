import { z } from "zod";
import { normalizeQuestion } from "./mistakes-core";

/**
 * Body of POST /api/mistakes, sent when a learner picks the wrong answer on a quiz card.
 * The quiz text is a fallback only: the server prefers the copy saved on the chat's messages,
 * so a client can't plant arbitrary text in the notebook through a real quiz.
 */
export const QuizMistakeBody = z.object({
  chatId: z.uuid(),
  picked: z.number().int().min(0).max(9),
  quiz: z.object({
    question: z.string().trim().min(2).max(2000),
    options: z.array(z.string().trim().min(1).max(500)).min(2).max(6),
    answerIndex: z.number().int().min(0).max(5),
    explanation: z.string().max(2000).default(""),
  }),
});
export type QuizMistakeBody = z.infer<typeof QuizMistakeBody>;

type QuizCard = {
  kind: "quiz";
  question: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
};

const isQuiz = (c: unknown): c is QuizCard => {
  const q = c as QuizCard;
  return (
    !!q &&
    q.kind === "quiz" &&
    typeof q.question === "string" &&
    Array.isArray(q.options) &&
    typeof q.answerIndex === "number"
  );
};

/** The saved quiz card matching the client's question, from the chat's recent messages' `cards`. */
export function findSavedQuiz(rows: { cards: unknown }[], question: string): QuizCard | null {
  const key = normalizeQuestion(question);
  for (const r of rows) {
    if (!Array.isArray(r.cards)) continue;
    const hit = r.cards.find((c) => isQuiz(c) && normalizeQuestion(c.question) === key);
    if (hit) return hit as QuizCard;
  }
  return null;
}

/**
 * What to save for a wrong quiz answer: the saved card when found (trusted), otherwise the
 * validated client copy. Null when the pick was actually right or out of range.
 */
export function quizMistake(
  body: QuizMistakeBody,
  saved: QuizCard | null,
): { question: string; wrong: string; correct: string; trusted: boolean } | null {
  const q = saved ?? body.quiz;
  if (q.answerIndex >= q.options.length || body.picked >= q.options.length || body.picked === q.answerIndex)
    return null;
  const explanation = (q.explanation ?? "").trim();
  const answer = q.options[q.answerIndex];
  return {
    question: q.question,
    wrong: q.options[body.picked],
    correct: explanation ? `${answer}. ${explanation}` : answer,
    trusted: Boolean(saved),
  };
}
