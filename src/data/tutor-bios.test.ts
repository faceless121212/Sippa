import { describe, expect, it } from "vitest";
import { guideSlugs } from "@/content/guides";
import { stemCharacters } from "./characters-stem";
import { tutorBios } from "./tutor-bios";

describe("tutor bios", () => {
  it("covers every STEM tutor and nothing else", () => {
    expect(Object.keys(tutorBios).sort()).toEqual(stemCharacters.map((c) => c.id).sort());
  });

  for (const [id, b] of Object.entries(tutorBios)) {
    describe(id, () => {
      it("is a 150–300-word bio in paragraphs", () => {
        const words = b.bio.trim().split(/\s+/).length;
        expect(words).toBeGreaterThanOrEqual(150);
        expect(words).toBeLessThanOrEqual(300);
        expect(b.bio.trim().split(/\n\s*\n/).length).toBeGreaterThanOrEqual(2);
      });

      it("has valid facts and links", () => {
        expect(b.knownFor.length).toBeGreaterThanOrEqual(3);
        expect(b.knownFor.length).toBeLessThanOrEqual(5);
        expect(b.wikipedia).toMatch(/^https:\/\/en\.wikipedia\.org\/wiki\/[^\s]+$/);
        for (const d of [b.birthDate, b.deathDate]) if (d) expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        if (b.birthDate && b.deathDate) expect(b.birthDate < b.deathDate).toBe(true);
        for (const g of b.guides) expect(guideSlugs).toContain(g);
      });

      it("matches the tutor's recorded year of death", () => {
        const c = stemCharacters.find((x) => x.id === id)!;
        if (c.diedYear && c.diedYear > 0 && b.deathDate)
          expect(b.deathDate.slice(0, 4)).toBe(String(c.diedYear));
      });
    });
  }
});
