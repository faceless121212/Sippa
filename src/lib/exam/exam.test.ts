import { describe, expect, it } from "vitest";
import { formulaSheets } from "@/content/formula-sheets";
import { BANK } from "./bank";
import { assemblePaper, fallbackPaper, verifyGenerated, type GeneratedQuestion } from "./build";
import { EXAMS, examById, examForSheet, predictGrade } from "./exams";
import {
  aggregate,
  markObjective,
  markOffline,
  markWrittenByKeywords,
  writtenFromAwards,
  wrongItems,
} from "./mark";
import { clientPaper, closeEnough, compute, Paper, parseNumber, Question, shuffleChoices } from "./paper";

const seeded =
  (seed = 1) =>
  () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

describe("exam config", () => {
  it("builds each exam from a formula sheet, with the sheet's topics", () => {
    // Not every sheet is an exam (geometry, general physics): only exam sheets get a paper.
    expect(EXAMS.length).toBeGreaterThanOrEqual(8);
    expect(new Set(EXAMS.map((e) => e.sheetSlug)).size).toBe(EXAMS.length);
    for (const e of EXAMS) {
      const s = formulaSheets.find((x) => x.slug === e.sheetSlug)!;
      expect(s, e.sheetSlug).toBeDefined();
      expect(examForSheet(s.slug)).toBe(e);
      expect(e.label).toBe(s.exam);
      for (const t of e.topics) expect(s.sections.map((x) => x.title)).toContain(t);
      expect(e.mcq).toBeLessThan(e.questions);
    }
    expect(examById("ap-chemistry")!.topics).not.toContain("Constants");
  });

  it("predicts grades from rough boundaries", () => {
    expect(predictGrade("ap", 100)).toBe("5");
    expect(predictGrade("ap", 70)).toBe("5");
    expect(predictGrade("ap", 69)).toBe("4");
    expect(predictGrade("ap", 0)).toBe("1");
    expect(predictGrade("gcse", 80)).toBe("9");
    expect(predictGrade("gcse", 41)).toBe("4");
    expect(predictGrade("gcse", 5)).toBe("U");
    expect(predictGrade("alevel", 85)).toBe("A*");
    expect(predictGrade("alevel", 55)).toBe("C");
    expect(predictGrade("alevel", 10)).toBe("U");
    expect(predictGrade("sat", 100)).toBe("800");
    expect(predictGrade("sat", 72)).toBe("650");
    expect(predictGrade("sat", 0)).toBe("300");
  });
});

describe("parseNumber", () => {
  it.each([
    ["20.4 m", 20.4],
    ["3.3 × 10⁻¹⁹ J", 3.3e-19],
    ["3.3e-19", 3.3e-19],
    ["1.2x10^4", 12000],
    ["1.2 * 10^(4)", 12000],
    ["1,200 N", 1200],
    ["−5", -5],
    ["$\\frac{1}{2}$", 0.5],
    ["1/2", 0.5],
    ["20 000 Pa", 20],
    ["120 µC", 120],
  ])("%s → %d", (raw, want) => {
    expect(parseNumber(raw)).toBeCloseTo(want, 25);
  });
  it("returns null without a number", () => {
    expect(parseNumber("no idea")).toBeNull();
    expect(parseNumber("1/0")).toBeNull();
  });
});

describe("fallback bank", () => {
  for (const exam of EXAMS) {
    it(`${exam.id}: valid questions on the exam's topics, numbers checked with the calculator`, () => {
      const items = BANK[exam.id];
      expect(items.length).toBeGreaterThanOrEqual(6);
      for (const b of items) {
        expect(exam.topics).toContain(b.topic);
        const { expression, ...rest } = b;
        expect(Question.safeParse({ ...rest, id: "q1" }).success).toBe(true);
        if (b.kind === "written") {
          expect(b.scheme.reduce((n, s) => n + s.marks, 0)).toBe(b.marks);
          continue;
        }
        expect(expression, b.stem).toBeTruthy();
        const v = compute(expression!);
        expect(v, expression).not.toBeNull();
        if (b.kind === "numeric") {
          expect(closeEnough(b.value, v!, 0.1), `${b.stem}: ${b.value} vs ${v}`).toBe(true);
          expect(
            closeEnough(parseNumber(b.display.replace(/\s(?=\d{3}\b)/g, ""))!, v!, b.tolerance),
            b.display,
          ).toBe(true);
          expect(b.scheme.reduce((n, s) => n + s.marks, 0)).toBe(b.marks);
        } else {
          const said = parseNumber(b.choices[b.answer]);
          expect(said, b.choices[b.answer]).not.toBeNull();
          expect(closeEnough(said!, v!, 2.5), `${b.stem}: ${said} vs ${v}`).toBe(true);
          expect(new Set(b.choices).size).toBe(4);
        }
      }
    });
  }

  it("builds a full paper per exam with shuffled MCQs", () => {
    for (const exam of EXAMS) {
      const p = fallbackPaper(exam, seeded(7));
      expect(Paper.safeParse(p).success).toBe(true);
      expect(p.questions.map((q) => q.id)).toEqual(p.questions.map((_, i) => `q${i + 1}`));
    }
    const positions = EXAMS.flatMap((e) =>
      fallbackPaper(e, seeded(3)).questions.flatMap((q) => (q.kind === "mcq" ? [q.answer] : [])),
    );
    expect(new Set(positions).size).toBeGreaterThan(1);
  });
});

describe("shuffleChoices", () => {
  it("keeps the right answer attached to its text", () => {
    const q = { choices: ["right", "a", "b", "c"], answer: 0 };
    for (let s = 1; s < 20; s++) {
      const out = shuffleChoices(q, seeded(s));
      expect(out.choices[out.answer]).toBe("right");
      expect([...out.choices].sort()).toEqual([...q.choices].sort());
    }
  });
});

const gen = (over: Partial<GeneratedQuestion>): GeneratedQuestion => ({
  topic: "Energy",
  kind: "numeric",
  stem: "A 2 kg ball moves at 3 m/s. What is its kinetic energy in J?",
  choices: [],
  correct_choice: -1,
  final_answer: "9 J",
  numeric_expression: "0.5*2*3^2",
  unit: "J",
  marks: 2,
  scheme: [
    { point: "Uses Ek = 1/2 m v^2", marks: 1, keywords: ["1/2"] },
    { point: "9 J", marks: 1, keywords: ["9"] },
  ],
  method: "Ek = 1/2 × 2 × 9 = 9 J",
  ...over,
});
const gcse = examById("gcse-physics")!;

describe("verifyGenerated", () => {
  it("keeps a numeric question whose answer the calculator reproduces", () => {
    const q = verifyGenerated(gen({}), "q1", gcse.topics);
    expect(q?.kind).toBe("numeric");
    expect(q && q.kind === "numeric" && q.value).toBe(9);
  });
  it("drops a wrong answer key, an unknown topic, or a broken expression", () => {
    expect(verifyGenerated(gen({ final_answer: "18 J" }), "q1", gcse.topics)).toBeNull();
    expect(verifyGenerated(gen({ topic: "Astrology" }), "q1", gcse.topics)).toBeNull();
    expect(verifyGenerated(gen({ numeric_expression: "0.5*2*(" }), "q1", gcse.topics)).toBeNull();
    expect(verifyGenerated(gen({ numeric_expression: "" }), "q1", gcse.topics)).toBeNull();
  });
  it("checks numeric MCQs: the marked choice must match the calculation", () => {
    const mcq = gen({
      kind: "mcq",
      choices: ["9 J", "18 J", "6 J", "3 J"],
      correct_choice: 0,
      marks: 1,
      scheme: [],
    });
    expect(verifyGenerated(mcq, "q1", gcse.topics)?.kind).toBe("mcq");
    expect(verifyGenerated({ ...mcq, correct_choice: 1 }, "q1", gcse.topics)).toBeNull();
    expect(verifyGenerated({ ...mcq, choices: ["9 J", "9 J", "6 J", "3 J"] }, "q1", gcse.topics)).toBeNull();
    expect(verifyGenerated({ ...mcq, choices: ["9 J", "6 J", "3 J"] }, "q1", gcse.topics)).toBeNull();
  });
  it("tops a paper up from the bank when too few questions survive", () => {
    const p = assemblePaper(gcse, [gen({}), gen({ final_answer: "1 J" })], seeded(2));
    expect(p.source).toBe("mixed");
    expect(p.questions).toHaveLength(Math.min(gcse.questions, 1 + BANK[gcse.id].length));
    expect(new Set(p.questions.map((q) => q.id)).size).toBe(p.questions.length);
  });
});

describe("clientPaper", () => {
  it("never includes answers, values, mark schemes or methods", () => {
    for (const exam of EXAMS) {
      const paper = fallbackPaper(exam, seeded(5));
      const json = JSON.stringify(clientPaper(paper));
      for (const q of paper.questions) {
        expect(json).not.toContain(q.method);
        if (q.kind !== "mcq") for (const s of q.scheme) expect(json).not.toContain(s.point);
        if (q.kind === "numeric" && q.display.length > 3) expect(json).not.toContain(q.display);
      }
      for (const c of clientPaper(paper)) {
        expect(Object.keys(c).sort()).toEqual(
          [
            "id",
            "topic",
            "kind",
            "marks",
            "stem",
            ...(c.kind === "mcq" ? ["choices"] : []),
            ...(c.unit ? ["unit"] : []),
          ].sort(),
        );
      }
    }
  });
});

describe("marking", () => {
  const paper = fallbackPaper(gcse, seeded(9));
  const mcq = paper.questions.find((q) => q.kind === "mcq")!;
  const num = paper.questions.find((q) => q.kind === "numeric")!;
  const wr = paper.questions.find((q) => q.kind === "written")! as Extract<Question, { kind: "written" }>;

  it("marks MCQs exactly", () => {
    if (mcq.kind !== "mcq") throw new Error();
    expect(markObjective(mcq, { choice: mcq.answer })!.awarded).toBe(1);
    expect(markObjective(mcq, { choice: (mcq.answer + 1) % 4 })!.awarded).toBe(0);
    expect(markObjective(mcq, { dontKnow: true })!.yours).toBe("I don't know");
    expect(markObjective(mcq, undefined)!.awarded).toBe(0);
  });

  it("marks numeric answers within tolerance, with units or scientific notation", () => {
    if (num.kind !== "numeric") throw new Error();
    const v = num.value;
    expect(markObjective(num, { text: `${v} ${num.unit}` })!.awarded).toBe(num.marks);
    expect(markObjective(num, { text: String(v * 1.01) })!.awarded).toBe(num.marks);
    expect(markObjective(num, { text: String(v * 1.2) })!.awarded).toBe(0);
    expect(markObjective(num, { text: v.toExponential() })!.awarded).toBe(num.marks);
    expect(markObjective(num, { text: "dunno" })!.feedback).toMatch(/number/);
    expect(markObjective(wr, { text: "x" })).toBeNull();
  });

  it("marks written answers by scheme keywords offline, and clamps AI marks", () => {
    expect(
      markWrittenByKeywords(wr, {
        text: "Energy is wasted heating the air, so useful output is less than input",
      }).awarded,
    ).toBe(2);
    expect(markWrittenByKeywords(wr, { text: "It gets wasted" }).awarded).toBe(1);
    expect(markWrittenByKeywords(wr, { text: "" }).awarded).toBe(0);
    expect(writtenFromAwards(wr, { text: "anything" }, [5, 5], "ok").awarded).toBe(wr.marks);
    expect(writtenFromAwards(wr, { text: "anything" }, [-1, 1], null).awarded).toBe(1);
    expect(writtenFromAwards(wr, { dontKnow: true }, [1, 1], null).awarded).toBe(0);
  });

  it("aggregates totals, per-topic scores and the grade", () => {
    const all = Object.fromEntries(
      paper.questions.map((q) => [
        q.id,
        q.kind === "mcq"
          ? { choice: q.answer }
          : q.kind === "numeric"
            ? { text: String(q.value) }
            : { text: "wasted to the surroundings, useful output less than input" },
      ]),
    );
    const perfect = markOffline(paper, all, "gcse");
    expect(perfect.pct).toBe(100);
    expect(perfect.grade).toBe("9");
    expect(wrongItems(perfect)).toHaveLength(0);
    expect(perfect.writtenMarker).toBe("keywords");

    const none = markOffline(paper, {}, "gcse", true);
    expect(none.marks).toBe(0);
    expect(none.grade).toBe("U");
    expect(none.late).toBe(true);
    expect(wrongItems(none)).toHaveLength(paper.questions.length);
    const topics = new Set(paper.questions.map((q) => q.topic));
    expect(none.byTopic.map((t) => t.topic).sort()).toEqual([...topics].sort());
    expect(none.byTopic.reduce((n, t) => n + t.max, 0)).toBe(none.max);

    const half = aggregate(
      paper,
      perfect.items.map((i, k) => (k % 2 ? { ...i, awarded: 0 } : i)),
      "ap",
    );
    expect(half.marks).toBeLessThan(perfect.marks);
    expect(half.byTopic.every((t) => t.pct >= 0 && t.pct <= 100)).toBe(true);
  });
});
