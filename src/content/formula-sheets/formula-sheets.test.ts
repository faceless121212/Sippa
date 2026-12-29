import katex from "katex";
import { describe, expect, it } from "vitest";
import { guideSlugs } from "@/content/guides";
import { stemCharacters } from "@/data/characters-stem";
import {
  formulaCount,
  formulaSheetFamily,
  formulaSheetGroups,
  formulaSheets,
  formulaSheetSlugs,
} from "./index";

describe("formula sheets", () => {
  it("has unique slugs and keywords", () => {
    expect(new Set(formulaSheetSlugs).size).toBe(formulaSheetSlugs.length);
    const kws = formulaSheets.map((s) => s.keyword);
    expect(new Set(kws).size).toBe(kws.length);
  });

  for (const s of formulaSheets) {
    describe(s.slug, () => {
      it("fits search-result length limits and targets its keyword", () => {
        expect(s.seoTitle.length).toBeLessThanOrEqual(60);
        expect(s.description.length).toBeGreaterThan(70);
        expect(s.description.length).toBeLessThanOrEqual(160);
        expect(s.seoTitle.toLowerCase().replace(/-/g, " ")).toContain(
          s.keyword.split(" ").slice(0, 2).join(" "),
        );
        expect(s.slug).toMatch(/^[a-z0-9-]+$/);
      });

      it("has enough formulas, tips and FAQs", () => {
        expect(s.sections.length).toBeGreaterThanOrEqual(4);
        expect(formulaCount(s)).toBeGreaterThanOrEqual(25);
        expect(s.tips.length).toBeGreaterThanOrEqual(3);
        expect(s.faq.length).toBeGreaterThanOrEqual(4);
      });

      it("links to guides and a tutor that exist", () => {
        for (const g of s.relatedGuides) expect(guideSlugs, `${s.slug} → ${g}`).toContain(g);
        const tutor = stemCharacters.find((c) => c.id === s.tutor.id);
        expect(tutor, s.tutor.id).toBeDefined();
        expect(tutor!.name).toBe(s.tutor.name);
      });

      it("says it isn't the official sheet", () => {
        expect(s.faq.some((f) => /our own compilation/i.test(f.a) && /check/i.test(f.a))).toBe(true);
      });

      it("has complete formulas that KaTeX can typeset", () => {
        const names = new Set<string>();
        for (const sec of s.sections)
          for (const f of sec.formulas) {
            expect(f.name.trim()).not.toBe("");
            expect(f.tex.trim()).not.toBe("");
            expect(f.use.trim()).not.toBe("");
            expect(names.has(f.name), `duplicate "${f.name}"`).toBe(false);
            names.add(f.name);
            expect(
              () => katex.renderToString(f.tex, { displayMode: true, throwOnError: true }),
              f.name,
            ).not.toThrow();
          }
      });
    });
  }

  it("puts every sheet in exactly one hub group", () => {
    const grouped = formulaSheetGroups().flatMap((g) => g.sheets.map((s) => s.slug));
    expect(grouped.sort()).toEqual([...formulaSheetSlugs].sort());
    expect(formulaSheetFamily(formulaSheets.find((s) => s.slug === "ap-statistics-formula-sheet")!)).toBe(
      "AP",
    );
    expect(formulaSheetFamily(formulaSheets.find((s) => s.slug === "calculus-formula-sheet")!)).toBe(
      "General",
    );
  });
});
