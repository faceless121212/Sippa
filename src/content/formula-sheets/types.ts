/**
 * Exam formula sheets (/formula-sheets): our own compilation of the formulas for one exam,
 * with what each symbol means and when to use it, plus a printable PDF. Formulas are facts; the
 * layout and wording are ours, not the exam board's. Every TeX string must render with KaTeX
 * (formula-sheets.test.ts checks it).
 */
export type Formula = {
  name: string;
  /** KaTeX source, without delimiters. */
  tex: string;
  /** What the symbols mean. */
  vars?: string;
  /** When to reach for it. */
  use: string;
  /**
   * True when the exam board's own reference sheet normally includes it; false = learn it by heart.
   * On a general reference sheet (`reference: true`), false marks the core formulas most courses
   * expect you to know by heart and true the ones you'd normally look up.
   */
  given: boolean;
};

export type FormulaSection = { title: string; formulas: Formula[] };

export type FormulaSheet = {
  slug: string;
  /** The H1. */
  title: string;
  /** <title>, ≤ 60 characters, contains the keyword. */
  seoTitle: string;
  /** Meta description, 70–160 characters. */
  description: string;
  /** Exam name as students say it ("AP Statistics"). */
  exam: string;
  /** Board / region line ("College Board, US"). */
  board: string;
  /**
   * A general sheet for a subject (calculus, intro physics), not tied to one exam board's printed
   * sheet: badges read "Memorize" / "Look it up" instead of "Memorize" / "On the sheet".
   */
  reference?: boolean;
  keyword: string;
  keywords: string[];
  /** ISO date. */
  updated: string;
  /** Short intro under the H1. */
  dek: string;
  /** Tutor the page recommends for practice. */
  tutor: { id: string; name: string };
  sections: FormulaSection[];
  /** Exam-day tips: short sentences. */
  tips: string[];
  faq: { q: string; a: string }[];
  /** Guide slugs that go deeper on topics in this sheet. */
  relatedGuides: string[];
};
