import { describe, expect, it } from "vitest";
import { seedCharacters } from "@/data/characters";
import { characterTitle, isIndexableCharacter, isIndexableExplore, jsonLd, metaDescription } from "./seo";

const base = {
  category: "famous" as const,
  tags: ["Physics", "Scientists"],
  visibility: "public" as const,
  status: "approved" as const,
  creatorId: null,
  description: "short",
};

describe("which character pages search engines index", () => {
  it("indexes public, approved Sippa characters", () => {
    expect(isIndexableCharacter(base)).toBe(true);
  });

  it("only indexes STEM tutors — never retired Lover or Friend characters", () => {
    expect(isIndexableCharacter({ ...base, category: "lover" })).toBe(false);
    expect(isIndexableCharacter({ ...base, category: "friend" })).toBe(false);
    expect(isIndexableCharacter({ ...base, tags: ["Writers", "Historical Figures"] })).toBe(false);
  });

  it("skips private, unlisted, pending and hidden characters", () => {
    expect(isIndexableCharacter({ ...base, visibility: "private" })).toBe(false);
    expect(isIndexableCharacter({ ...base, visibility: "unlisted" })).toBe(false);
    expect(isIndexableCharacter({ ...base, status: "pending" })).toBe(false);
    expect(isIndexableCharacter({ ...base, status: "hidden" })).toBe(false);
  });

  it("indexes community characters only once they have a real description", () => {
    expect(isIndexableCharacter({ ...base, creatorId: "u1", description: "A barista." })).toBe(false);
    expect(isIndexableCharacter({ ...base, creatorId: "u1", description: "x ".repeat(80) })).toBe(true);
  });

  it("indexes every seed tutor", () => {
    for (const c of seedCharacters)
      expect(
        isIndexableCharacter({ ...c, visibility: "public", status: "approved", creatorId: null }),
        c.id,
      ).toBe(true);
  });
});

describe("explore URLs", () => {
  const clean = { sort: "popular", offset: 0 };
  it("indexes the main list, a category and a tag", () => {
    expect(isIndexableExplore(clean)).toBe(true);
    expect(isIndexableExplore({ ...clean, category: "famous" })).toBe(true);
  });
  it("keeps search, filters, sorts, pages and Lover out", () => {
    expect(isIndexableExplore({ ...clean, q: "tea" })).toBe(false);
    expect(isIndexableExplore({ ...clean, gender: "male" })).toBe(false);
    expect(isIndexableExplore({ ...clean, sort: "new" })).toBe(false);
    expect(isIndexableExplore({ ...clean, offset: 12 })).toBe(false);
    expect(isIndexableExplore({ ...clean, category: "lover" })).toBe(false);
  });
});

describe("titles and descriptions", () => {
  it("names the character and what kind of AI it is", () => {
    expect(characterTitle("Marie Curie", "famous", "Chemistry")).toBe(
      "Learn Chemistry with Marie Curie — AI tutor",
    );
    expect(characterTitle("Marie Curie", "famous")).toBe("Chat with Marie Curie — AI character");
    expect(characterTitle("Pip", "friend")).toBe("Chat with Pip — AI friend");
  });
  it("keeps descriptions under ~160 characters, cut on a word", () => {
    const d = metaDescription("A hook.", "word ".repeat(100));
    expect(d.length).toBeLessThanOrEqual(158);
    expect(d.endsWith("…")).toBe(true);
    expect(metaDescription("Short hook.", "Short body.")).toBe("Short hook. Short body.");
  });
  it("JSON-LD can't close its script tag", () => {
    expect(jsonLd({ a: "</script><script>" })).not.toContain("</script>");
  });
});
