import { describe, expect, it } from "vitest";
import {
  type MistakeRow,
  cleanMistake,
  dedupeMistakes,
  dueMistakes,
  dueMistakesNote,
  LIMITS,
  MAX_PER_EVENT,
  normalizeQuestion,
  RESOLVE_STREAK,
  reviewMistake,
  type MistakeInput,
} from "./mistakes-core";
import { findSavedQuiz, QuizMistakeBody, quizMistake } from "./mistake-report";
import { buildReviewItems, close, optionNumber } from "./mistakes-review-core";
import { placementMistakes } from "@/lib/placement/server";
import { ITEM_BY_ID } from "@/lib/placement/items";

const base = {
  subject: "physics",
  topic: "Kinematics",
  question: "A ball is thrown up at 20 m/s. How high?",
  wrong: "40 m",
  correct: "About 20.4 m, from v² = u² − 2gh with v = 0.",
  source: "checker",
} satisfies MistakeInput;
const now = new Date("2026-12-27T12:00:00Z");
const DAY = 86_400_000;

describe("cleanMistake", () => {
  it("trims, normalizes the topic and clamps long text", () => {
    const m = cleanMistake({ ...base, question: `  ${"x".repeat(3000)}  `, wrong: "y".repeat(2000) })!;
    expect(m.topic).toBe("kinematics");
    expect(m.question.length).toBe(LIMITS.question);
    expect(m.wrong!.length).toBe(LIMITS.wrong);
  });
  it("rejects missing question/answer and unknown subjects or sources", () => {
    expect(cleanMistake({ ...base, question: " " })).toBeNull();
    expect(cleanMistake({ ...base, correct: "" })).toBeNull();
    expect(cleanMistake({ ...base, subject: "history" as never })).toBeNull();
    expect(cleanMistake({ ...base, source: "spam" as never })).toBeNull();
  });
  it("uses 'general' when there is no topic and null for an empty wrong answer", () => {
    const m = cleanMistake({ ...base, topic: "", wrong: "  " })!;
    expect(m.topic).toBe("general");
    expect(m.wrong).toBeNull();
  });
});

describe("dedupe", () => {
  it("ignores case, spacing, punctuation and LaTeX delimiters", () => {
    expect(normalizeQuestion("What is \\(2+3\\)?")).toBe(normalizeQuestion("what is 2+3"));
  });
  it("drops questions already open and repeats within the batch, and caps the batch", () => {
    const out = dedupeMistakes(
      [base, { ...base, question: base.question.toUpperCase() }, { ...base, question: "New one?" }],
      [],
    );
    expect(out.map((m) => m.question)).toEqual([base.question, "New one?"]);
    expect(dedupeMistakes([base], [`  ${base.question.toLowerCase()} `])).toEqual([]);
    const many = Array.from({ length: 9 }, (_, i) => ({ ...base, question: `Question ${i}?` }));
    expect(dedupeMistakes(many, [])).toHaveLength(MAX_PER_EVENT);
  });
});

describe("reviewMistake", () => {
  const row = { stability: 1, streak: 0, reviews: 0 };
  it("a right answer pushes the next review out and grows stability", () => {
    const r = reviewMistake(row, true, now);
    expect(r.stability).toBeGreaterThan(1);
    expect(new Date(r.due_at).getTime()).toBeGreaterThan(now.getTime() + DAY / 2);
    expect(r).toMatchObject({ streak: 1, reviews: 1, resolved_at: null });
  });
  it("a wrong answer resets to tomorrow and clears the streak", () => {
    const r = reviewMistake({ stability: 20, streak: 2, reviews: 5 }, false, now);
    expect(r).toMatchObject({ stability: 1, streak: 0, reviews: 6, resolved_at: null });
    expect(new Date(r.due_at).getTime()).toBe(now.getTime() + DAY);
  });
  it(`resolves after ${RESOLVE_STREAK} right in a row, with growing intervals`, () => {
    let s = { ...row };
    const gaps: number[] = [];
    let resolved: string | null = null;
    for (let i = 0; i < RESOLVE_STREAK; i++) {
      const r = reviewMistake(s, true, now);
      gaps.push(new Date(r.due_at).getTime() - now.getTime());
      s = r;
      resolved = r.resolved_at;
    }
    expect(resolved).toBe(now.toISOString());
    expect(gaps[1]).toBeGreaterThan(gaps[0]);
    expect(gaps[2]).toBeGreaterThan(gaps[1]);
  });
});

describe("due mistakes and the planner note", () => {
  type Row = Pick<
    MistakeRow,
    "subject" | "topic" | "question" | "wrong" | "correct" | "due_at" | "resolved_at"
  >;
  const rows: Row[] = [
    { ...base, wrong: "40 m", due_at: new Date(now.getTime() - DAY).toISOString(), resolved_at: null },
    {
      ...base,
      subject: "math" as const,
      topic: "fractions",
      question: "1/2+1/3?",
      wrong: null,
      correct: "5/6",
      due_at: new Date(now.getTime() - 2 * DAY).toISOString(),
      resolved_at: null,
    },
    { ...base, question: "later", due_at: new Date(now.getTime() + DAY).toISOString(), resolved_at: null },
    {
      ...base,
      question: "done",
      due_at: new Date(now.getTime() - DAY).toISOString(),
      resolved_at: now.toISOString(),
    },
  ];
  it("keeps only unresolved, due rows, oldest first", () => {
    expect(dueMistakes(rows, now).map((r) => r.question)).toEqual(["1/2+1/3?", base.question]);
  });
  it("filters by the tutor's subjects and is null when nothing is due", () => {
    const note = dueMistakesNote(rows, ["physics"], now)!;
    expect(note).toContain("1 in total");
    expect(note).toContain('They answered "40 m"');
    expect(note).not.toContain("fractions");
    expect(dueMistakesNote(rows, ["cs"], now)).toBeNull();
    expect(dueMistakesNote([], undefined, now)).toBeNull();
  });
});

describe("quiz mistake route body", () => {
  const quiz = {
    question: "What is \\(2^3\\)?",
    options: ["6", "8", "9"],
    answerIndex: 1,
    explanation: "2·2·2.",
  };
  const body = (over: object = {}) =>
    QuizMistakeBody.safeParse({ chatId: "11111111-1111-4111-8111-111111111111", picked: 0, quiz, ...over });
  it("validates ids, picks and quiz shape", () => {
    expect(body().success).toBe(true);
    expect(body({ chatId: "nope" }).success).toBe(false);
    expect(body({ picked: -1 }).success).toBe(false);
    expect(body({ quiz: { ...quiz, options: ["only one"] } }).success).toBe(false);
    expect(body({ quiz: { ...quiz, question: "x".repeat(2001) } }).success).toBe(false);
  });
  it("prefers the saved card over client text, and skips right answers", () => {
    const parsed = body({ quiz: { ...quiz, options: ["6", "8", "planted text"] } });
    const b = parsed.success ? parsed.data : null!;
    const saved = findSavedQuiz(
      [{ cards: null }, { cards: [{ kind: "plot" }, { kind: "quiz", ...quiz }] }],
      "what is 2^3",
    );
    expect(saved?.options).toEqual(["6", "8", "9"]);
    expect(quizMistake(b, saved)).toEqual({
      question: quiz.question,
      wrong: "6",
      correct: "8. 2·2·2.",
      trusted: true,
    });
    expect(quizMistake({ ...b, picked: 1 }, saved)).toBeNull();
    expect(quizMistake(b, null)?.trusted).toBe(false);
  });
});

describe("review items", () => {
  const m = [{ id: 7, topic: "kinematics", question: "Old?", correct: "20.4 m", wrong: "40 m" }];
  const draft = {
    id: 7,
    question: "A ball is thrown up at 10 m/s. How high does it go?",
    options: ["5.1 m", "10 m", "1.0 m", "20 m"],
    answer_index: 0,
    explanation: "h = u²/2g.",
    check_expression: "10^2/(2*9.8)",
  };
  const evaluate = (e: string) => (e === "10^2/(2*9.8)" ? 100 / 19.6 : null);
  it("reads numbers from options", () => {
    expect(optionNumber("5.1 m")).toBe(5.1);
    expect(optionNumber("\\(3.2\\times10^{4}\\)")).toBe(32000);
    expect(optionNumber("1,200 J")).toBe(1200);
    expect(optionNumber("the chain rule")).toBeNull();
    expect(close(5.1, 100 / 19.6)).toBe(true);
  });
  it("uses a draft whose numeric answer the calculator confirms", () => {
    expect(buildReviewItems(m, [draft], evaluate)[0]).toMatchObject({ mode: "mcq", answerIndex: 0 });
  });
  it("falls back to a self-check card when the check fails, the draft is malformed or missing", () => {
    expect(buildReviewItems(m, [{ ...draft, answer_index: 1 }], evaluate)[0].mode).toBe("self");
    expect(buildReviewItems(m, [{ ...draft, options: ["5.1 m"] }], evaluate)[0].mode).toBe("self");
    expect(
      buildReviewItems(m, [{ ...draft, options: ["5.1 m", "5.10 m", "2", "3"] }], evaluate)[0].mode,
    ).toBe("self");
    expect(buildReviewItems(m, [], evaluate)[0]).toMatchObject({
      mode: "self",
      correct: "20.4 m",
      wrong: "40 m",
    });
  });
});

describe("placement mistakes", () => {
  it("records wrong answers at or below the learner's level only, at most five", () => {
    const easy = [...ITEM_BY_ID.values()].filter((i) => i.subject === "math").sort((a, b) => a.b - b.b);
    const answers = easy.map((i) => ({ id: i.id, choice: (i.answer + 1) % i.options.length }));
    const result = { subject: "math", theta: easy[2].b } as Parameters<typeof placementMistakes>[1];
    const out = placementMistakes(answers, result);
    expect(out.length).toBe(3);
    expect(out.every((m) => m.source === "placement" && m.subject === "math")).toBe(true);
    expect(out[0].correct).toBe(easy[0].options[easy[0].answer]);
    expect(placementMistakes([{ id: easy[0].id, choice: -1 }], result)[0].wrong).toBe("I don't know");
    expect(placementMistakes(answers, { ...result, theta: 9 }).length).toBe(5);
    expect(placementMistakes([{ id: easy[0].id, choice: easy[0].answer }], result)).toEqual([]);
  });
});
