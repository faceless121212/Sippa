import { describe, expect, it } from "vitest";
import { subjects, subjectsOf } from "@/config/subjects";
import { guideSlugs, guides } from "@/content/guides";
import { stemCharacters } from "@/data/characters-stem";
import { POPULAR_GUIDES, SUBJECT_GUIDES, tutorGuides, tutorSurname } from "./related";

describe("guide link lists", () => {
  it("only name guides that exist, without repeats", () => {
    for (const list of [...Object.values(SUBJECT_GUIDES), POPULAR_GUIDES]) {
      for (const slug of list) expect(guideSlugs).toContain(slug);
      expect(new Set(list).size).toBe(list.length);
    }
  });

  it("cover every subject", () => {
    for (const s of subjects) expect(SUBJECT_GUIDES[s.id].length).toBeGreaterThanOrEqual(6);
  });

  it("every guide links to at least 3 others", () => {
    for (const g of guides)
      expect(g.related.filter((r) => guideSlugs.includes(r)).length).toBeGreaterThanOrEqual(3);
  });
});

describe("tutorSurname", () => {
  it("picks the word a guide would use", () => {
    expect(tutorSurname("Isaac Newton")).toBe("Newton");
    expect(tutorSurname("Hypatia of Alexandria")).toBe("Hypatia");
    expect(tutorSurname("René Descartes")).toBe("Descartes");
    expect(tutorSurname("Archimedes")).toBe("Archimedes");
  });
});

describe("tutorGuides", () => {
  it("gives every tutor 3 to 6 distinct, existing guides", () => {
    for (const c of stemCharacters) {
      const list = tutorGuides(
        c.name,
        subjectsOf(c.tags).map((s) => s.id),
      );
      expect(list.length, c.name).toBeGreaterThanOrEqual(3);
      expect(list.length).toBeLessThanOrEqual(6);
      expect(new Set(list.map((g) => g.slug)).size).toBe(list.length);
    }
  });

  it("puts guides about the tutor first", () => {
    expect(tutorGuides("Johannes Kepler", ["physics", "math"])[0].slug).toBe("keplers-laws");
    expect(tutorGuides("Blaise Pascal", ["math", "cs"])[0].slug).toBe("pascals-triangle");
    expect(tutorGuides("Alan Turing", ["cs", "math"]).map((g) => g.slug)).toContain(
      "what-is-a-turing-machine",
    );
  });

  it("returns nothing without a subject", () => {
    expect(tutorGuides("Someone", [])).toEqual([]);
  });
});
