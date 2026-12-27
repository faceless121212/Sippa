import type { SubjectId } from "@/config/subjects";
import { formulaSheets } from "@/content/formula-sheets";

/**
 * Exams the practice-paper simulator covers: the six exams with a formula sheet. Topics are the
 * sheet's sections, so a paper, the sheet and the tutor all use the same words.
 */
export type GradeScale = "ap" | "gcse" | "alevel" | "sat";

export type ExamConfig = {
  id: string;
  label: string;
  board: string;
  subject: SubjectId;
  /** Formula sheet the exam is built from (slug under /formula-sheets). */
  sheetSlug: string;
  /** Tutor recommended for follow-up practice (the sheet's tutor). */
  tutor: { id: string; name: string };
  topics: string[];
  scale: GradeScale;
  /** A short paper: this many questions, about half multiple choice. */
  questions: number;
  mcq: number;
  minutes: number;
};

type Base = Omit<ExamConfig, "label" | "board" | "tutor" | "topics" | "sheetSlug"> & {
  sheetSlug: string;
  skipTopics?: string[];
};

const BASE: Base[] = [
  {
    id: "ap-statistics",
    sheetSlug: "ap-statistics-formula-sheet",
    subject: "math",
    scale: "ap",
    questions: 8,
    mcq: 5,
    minutes: 20,
  },
  {
    id: "gcse-physics",
    sheetSlug: "gcse-physics-equation-sheet",
    subject: "physics",
    scale: "gcse",
    questions: 8,
    mcq: 4,
    minutes: 20,
  },
  {
    id: "ap-physics-1",
    sheetSlug: "ap-physics-1-formula-sheet",
    subject: "physics",
    scale: "ap",
    questions: 8,
    mcq: 5,
    minutes: 20,
  },
  {
    id: "ap-chemistry",
    sheetSlug: "ap-chemistry-formula-sheet",
    subject: "chemistry",
    scale: "ap",
    questions: 8,
    mcq: 5,
    minutes: 20,
    skipTopics: ["Constants"],
  },
  {
    id: "a-level-maths",
    sheetSlug: "a-level-maths-formula-booklet",
    subject: "math",
    scale: "alevel",
    questions: 8,
    mcq: 3,
    minutes: 25,
  },
  {
    id: "ap-physics-2",
    sheetSlug: "ap-physics-2-formula-sheet",
    subject: "physics",
    scale: "ap",
    questions: 8,
    mcq: 5,
    minutes: 20,
  },
  {
    id: "ap-physics-c",
    sheetSlug: "ap-physics-c-formula-sheet",
    subject: "physics",
    scale: "ap",
    questions: 8,
    mcq: 4,
    minutes: 25,
  },
  {
    id: "sat-math",
    sheetSlug: "sat-math-formula-sheet",
    subject: "math",
    scale: "sat",
    questions: 8,
    mcq: 5,
    minutes: 15,
  },
  {
    id: "gcse-maths",
    sheetSlug: "gcse-maths-formula-sheet",
    subject: "math",
    scale: "gcse",
    questions: 8,
    mcq: 3,
    minutes: 20,
  },
];

export const EXAMS: ExamConfig[] = BASE.map(({ skipTopics, ...b }) => {
  const sheet = formulaSheets.find((s) => s.slug === b.sheetSlug);
  if (!sheet) throw new Error(`No formula sheet ${b.sheetSlug}`);
  return {
    ...b,
    label: sheet.exam,
    board: sheet.board,
    tutor: sheet.tutor,
    topics: sheet.sections.map((s) => s.title).filter((t) => !skipTopics?.includes(t)),
  };
});

export const EXAM_IDS = EXAMS.map((e) => e.id) as [string, ...string[]];
export const examById = (id: string) => EXAMS.find((e) => e.id === id);
export const examForSheet = (slug: string) => EXAMS.find((e) => e.sheetSlug === slug);

/**
 * Predicted grade from a percentage. ROUGH ESTIMATES: real boundaries change every year and
 * a short 8-question paper is a noisy sample, so the UI always says the grade is an estimate.
 * AP: scaled 1–5; GCSE: 9–1 (U below 1); A-level: A*–E (U below E); SAT: Math section score
 * 200–800 in steps of 50 (a short paper can't separate scores more finely than that).
 */
const BOUNDARIES: Record<GradeScale, [number, string][]> = {
  ap: [
    [70, "5"],
    [55, "4"],
    [40, "3"],
    [25, "2"],
    [0, "1"],
  ],
  gcse: [
    [80, "9"],
    [72, "8"],
    [64, "7"],
    [56, "6"],
    [48, "5"],
    [40, "4"],
    [30, "3"],
    [20, "2"],
    [10, "1"],
    [0, "U"],
  ],
  alevel: [
    [80, "A*"],
    [70, "A"],
    [60, "B"],
    [50, "C"],
    [40, "D"],
    [30, "E"],
    [0, "U"],
  ],
  sat: [
    [95, "800"],
    [88, "750"],
    [80, "700"],
    [70, "650"],
    [60, "600"],
    [50, "550"],
    [40, "500"],
    [30, "450"],
    [20, "400"],
    [10, "350"],
    [0, "300"],
  ],
};

export function predictGrade(scale: GradeScale, pct: number): string {
  return BOUNDARIES[scale].find(([min]) => pct >= min)![1];
}

export const SCALE_LABEL: Record<GradeScale, string> = {
  ap: "AP score (1–5)",
  gcse: "GCSE grade (9–1)",
  alevel: "A-level grade (A*–E)",
  sat: "SAT Math score (200–800)",
};
