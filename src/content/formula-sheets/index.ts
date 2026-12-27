import { aLevelMaths } from "./a-level-maths";
import { apChemistry } from "./ap-chemistry";
import { apPhysics1 } from "./ap-physics-1";
import { apPhysics2 } from "./ap-physics-2";
import { apPhysicsC } from "./ap-physics-c";
import { apStatistics } from "./ap-statistics";
import { calculus } from "./calculus";
import { gcseMaths } from "./gcse-maths";
import { gcsePhysics } from "./gcse-physics";
import { geometry } from "./geometry";
import { physics } from "./physics";
import { satMath } from "./sat-math";
import type { FormulaSheet } from "./types";

/** In the order of search demand (docs/formula-sheets-plan.md). */
export const formulaSheets: FormulaSheet[] = [
  apStatistics,
  gcsePhysics,
  apPhysics1,
  apChemistry,
  aLevelMaths,
  apPhysics2,
  // Rows 7–9 of the plan.
  calculus,
  physics,
  apPhysicsC,
  // Rows 10–12 of the plan.
  satMath,
  geometry,
  gcseMaths,
];

export const formulaSheetSlugs = formulaSheets.map((s) => s.slug);

export const getFormulaSheet = (slug: string) => formulaSheets.find((s) => s.slug === slug);

export const formulaSheetPath = (slug: string) => `/formula-sheets/${slug}`;
export const formulaSheetPdf = (slug: string) => `/formula-sheets/${slug}.pdf`;

export const formulaCount = (s: FormulaSheet) => s.sections.reduce((n, sec) => n + sec.formulas.length, 0);
