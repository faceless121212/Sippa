import { describe, expect, it } from "vitest";
import { avatarLooks } from "./avatar-looks";
import { isStemCharacter, subjects, subjectsOf } from "@/config/subjects";
import { existsSync } from "node:fs";
import path from "node:path";
import { seedCharacters } from "./characters";
import manifest from "./avatar-manifest.json";
import credits from "./portrait-credits.json";

const THIS_YEAR = new Date().getFullYear();

describe("seed characters (spec §6 rules)", () => {
  it("every seed character is a STEM tutor, with at least 4 per subject and unique ids", () => {
    for (const c of seedCharacters) {
      expect(isStemCharacter(c), c.id).toBe(true);
      expect(subjectsOf(c.tags).length, c.id).toBeGreaterThanOrEqual(1);
    }
    for (const s of subjects) {
      expect(seedCharacters.filter((c) => c.tags.includes(s.tag)).length, s.id).toBeGreaterThanOrEqual(4);
    }
    expect(new Set(seedCharacters.map((c) => c.id)).size).toBe(seedCharacters.length);
  });

  it("every tutor is a real historical scientist (no fictional archetypes, no living people)", () => {
    for (const c of seedCharacters) expect(c.famousType, c.id).toBe("historical");
  });

  it("every Lover character is a stated adult aged 21+", () => {
    for (const c of seedCharacters.filter((c) => c.category === "lover")) {
      expect(c.age, c.id).toBeGreaterThanOrEqual(21);
    }
  });

  it("every stated age is 18+", () => {
    for (const c of seedCharacters.filter((c) => c.age !== undefined))
      expect(c.age, c.id).toBeGreaterThanOrEqual(18);
  });

  it("every Famous character is either a real person who died 70+ years ago, or a fictional archetype", () => {
    for (const c of seedCharacters.filter((c) => c.category === "famous")) {
      expect(["historical", "inspired"], c.id).toContain(c.famousType);
      if (c.famousType === "historical") {
        expect(c.diedYear, c.id).toBeDefined();
        expect(THIS_YEAR - c.diedYear!, c.id).toBeGreaterThanOrEqual(70);
      } else {
        expect(c.diedYear, `${c.id} is fictional — no death year`).toBeUndefined();
      }
    }
  });

  it("photo-realistic portraits are only for fictional characters, never real people", () => {
    for (const c of seedCharacters) {
      if (avatarLooks[c.id]?.style !== "photo") continue;
      expect(c.famousType, c.id).not.toBe("historical");
      expect(c.diedYear, c.id).toBeUndefined();
    }
  });

  it("no minor-coded wording anywhere in a character sheet", () => {
    const minor = /\b(child|kid|teen|teenager|minor|underage|schoolgirl|schoolboy|high school|classmate)\b/i;
    for (const c of seedCharacters) {
      const text = [c.hook, c.description, c.backstory, c.firstMessage, ...c.tags].join(" ");
      expect(minor.test(text), c.id).toBe(false);
    }
  });

  // Owner decision 2026-12-26: tutors use AI-painted portraits (`npm run avatars -- --tutors`).
  // Any tutor still on a real painting must carry its public-domain Wikimedia credit.
  it("every tutor has a portrait on disk, AI-made or credited", () => {
    for (const c of seedCharacters) {
      expect(manifest, c.id).toContain(c.id);
      expect(existsSync(path.join(process.cwd(), "public", "characters", `${c.id}.jpg`)), c.id).toBe(true);
      const credit = (credits as Record<string, { artist: string; license: string; source: string }>)[c.id];
      if (!credit) {
        expect(avatarLooks[c.id], c.id).toBeDefined();
        continue;
      }
      expect(credit.license, c.id).toBe("Public domain");
      expect(credit.source, c.id).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    }
  });

  it("has a complete sheet and a portrait description", () => {
    for (const c of seedCharacters) {
      expect(c.hook.length, c.id).toBeLessThanOrEqual(90);
      expect(c.traits.length, c.id).toBeGreaterThanOrEqual(3);
      expect(c.exampleDialogues.length, c.id).toBeGreaterThanOrEqual(2);
      expect(c.firstMessage.length, c.id).toBeGreaterThan(0);
      // A look is only needed for AI generation; a real portrait replaces it.
      expect(avatarLooks[c.id] ?? (credits as Record<string, unknown>)[c.id], c.id).toBeDefined();
    }
  });
});
