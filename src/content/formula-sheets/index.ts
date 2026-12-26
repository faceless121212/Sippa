import { aLevelMaths } from "./a-level-maths";
import { apChemistry } from "./ap-chemistry";
import { apPhysics1 } from "./ap-physics-1";
import { apPhysics2 } from "./ap-physics-2";
import { apStatistics } from "./ap-statistics";
import { gcsePhysics } from "./gcse-physics";
import type { FormulaSheet } from "./types";

/** In the order of search demand (docs/formula-sheets-plan.md). */
export const formulaSheets: FormulaSheet[] = [
  apStatistics,
  gcsePhysics,
  apPhysics1,
  apChemistry,
  aLevelMaths,
  apPhysics2,
];

export const formulaSheetSlugs = formulaSheets.map((s) => s.slug);

export const getFormulaSheet = (slug: string) => formulaSheets.find((s) => s.slug === slug);

export const formulaSheetPath = (slug: string) => `/formula-sheets/${slug}`;
export const formulaSheetPdf = (slug: string) => `/formula-sheets/${slug}.pdf`;

export const formulaCount = (s: FormulaSheet) => s.sections.reduce((n, sec) => n + sec.formulas.length, 0);
