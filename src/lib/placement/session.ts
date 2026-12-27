import { z } from "zod";
import type { SubjectId } from "@/config/subjects";
import { START_MASTERY } from "@/lib/tutor/learner-model";
import {
  estimate,
  levelOf,
  MAX_ITEMS,
  nextItem,
  shouldStop,
  topicSeeds,
  toPublic,
  type Level,
  type PublicItem,
  type TopicSeed,
} from "./irt";
import { ITEM_BY_ID, PLACEMENT_ITEMS } from "./items";

/**
 * One step of the placement test, stateless: the client sends every answer so far (item id +
 * chosen option) and gets the next item or the result. Correctness is always recomputed from
 * the server's answer key, so the client never holds the key and can't claim a right answer.
 */

export const GOALS = ["exam", "course", "curious"] as const;
export const EXAMS = ["sat", "ap", "gcse", "a-level", "university", "other"] as const;
export const SUBJECT_IDS = ["math", "physics", "chemistry", "cs"] as const;

export const StepInput = z.object({
  subject: z.enum(SUBJECT_IDS),
  goal: z.enum(GOALS).optional(),
  exam: z.enum(EXAMS).optional(),
  answers: z
    // choice −1 = "I don't know", scored as wrong.
    .array(z.object({ id: z.string().max(40), choice: z.number().int().min(-1).max(9) }))
    .max(MAX_ITEMS),
});
export type StepInput = z.infer<typeof StepInput>;

/** The tutor each subject's first lesson is with. */
export const STARTER_TUTOR: Record<SubjectId, string> = {
  math: "leonhard-euler",
  physics: "isaac-newton",
  chemistry: "marie-curie",
  cs: "alan-turing",
};

export type Feedback = { id: string; correct: boolean; answer: number };

export type PlacementResult = {
  subject: SubjectId;
  theta: number;
  se: number;
  level: Level;
  score: { correct: number; asked: number };
  seeds: TopicSeed[];
  strong: string[];
  weak: string[];
  /** What the first lesson is about: the weakest topic, or the next challenge if none was missed. */
  focus: string;
  tutorId: string;
  lessonPrompt: string;
};

export type Step =
  | { done: false; item: PublicItem; index: number; max: number; last: Feedback | null }
  | { done: true; result: PlacementResult; last: Feedback | null };

export function runStep(input: StepInput): Step | { error: string } {
  const seen = new Set<string>();
  const responses: { id: string; correct: boolean }[] = [];
  for (const a of input.answers) {
    const item = ITEM_BY_ID.get(a.id);
    if (!item || item.subject !== input.subject) return { error: "Unknown question." };
    if (seen.has(a.id)) return { error: "Each question can be answered once." };
    if (a.choice >= item.options.length) return { error: "Invalid choice." };
    seen.add(a.id);
    responses.push({ id: a.id, correct: a.choice === item.answer });
  }
  const lastAnswer = input.answers.at(-1);
  const last: Feedback | null = lastAnswer
    ? { id: lastAnswer.id, correct: responses.at(-1)!.correct, answer: ITEM_BY_ID.get(lastAnswer.id)!.answer }
    : null;

  const { theta, se } = estimate(responses, ITEM_BY_ID);
  const remaining = PLACEMENT_ITEMS.filter((i) => i.subject === input.subject && !seen.has(i.id)).length;
  if (!shouldStop(responses.length, se, remaining)) {
    const item = nextItem(theta, input.subject, seen, PLACEMENT_ITEMS)!;
    return { done: false, item: toPublic(item), index: responses.length, max: MAX_ITEMS, last };
  }

  const seeds = topicSeeds(theta, responses, ITEM_BY_ID).sort((x, y) => x.mastery - y.mastery);
  const weak = seeds.filter((s) => s.mastery < START_MASTERY).map((s) => s.topic);
  const strong = seeds
    .filter((s) => s.mastery > START_MASTERY)
    .map((s) => s.topic)
    .reverse();
  // Nothing missed: aim the first lesson at the easiest unseen topic just above their level.
  const challenge = PLACEMENT_ITEMS.filter(
    (i) => i.subject === input.subject && !seen.has(i.id) && !strong.includes(i.topic),
  ).sort((x, y) => Math.abs(x.b - (theta + 0.5)) - Math.abs(y.b - (theta + 0.5)))[0];
  const focus = weak[0] ?? challenge?.topic ?? seeds[0]?.topic ?? "the basics";
  const level = levelOf(theta);
  return {
    done: true,
    last,
    result: {
      subject: input.subject,
      theta: Math.round(theta * 100) / 100,
      se: Math.round(se * 100) / 100,
      level,
      score: { correct: responses.filter((r) => r.correct).length, asked: responses.length },
      seeds,
      strong,
      weak,
      focus,
      tutorId: STARTER_TUTOR[input.subject],
      lessonPrompt: lessonPrompt(focus, level, input),
    },
  };
}

const EXAM_LABEL: Record<(typeof EXAMS)[number], string> = {
  sat: "the SAT",
  ap: "an AP exam",
  gcse: "my GCSEs",
  "a-level": "my A-levels",
  university: "a university course",
  other: "an exam",
};

/** The learner's first message to their tutor (sent when the chat opens). At most 300 characters. */
export function lessonPrompt(focus: string, level: Level, input: Pick<StepInput, "goal" | "exam">): string {
  const why =
    input.goal === "exam" && input.exam
      ? ` I'm preparing for ${EXAM_LABEL[input.exam]}.`
      : input.goal === "course"
        ? " It's for a course I'm taking."
        : "";
  return `I just took the placement test and came out ${level}. Can you give me a short lesson on ${focus}, starting from where I am, with one practice question at the end?${why}`.slice(
    0,
    300,
  );
}
