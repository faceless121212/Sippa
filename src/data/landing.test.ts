import { describe, expect, it } from "vitest";
import { isStemCharacter, subjects } from "@/config/subjects";
import { parseRichText } from "@/lib/chat/rich-text";
import { heroLesson, hotThisWeek, sampleCharacters, tutorsBySubject } from "./landing";

describe("landing sample data", () => {
  it("shows 4 tutors per subject, each teaching that subject", () => {
    for (const s of subjects) {
      const tutors = tutorsBySubject(s.id);
      expect(tutors, s.id).toHaveLength(4);
      for (const t of tutors) expect(t.tags, `${t.id} teaches ${s.label}`).toContain(s.tag);
    }
  });

  it("only shows STEM tutors who are historical figures", () => {
    for (const c of [...sampleCharacters, ...hotThisWeek]) {
      expect(isStemCharacter(c), c.id).toBe(true);
      expect(c.famousType, c.id).toBe("historical");
    }
    expect(hotThisWeek).toHaveLength(6);
  });

  it("hooks fit in 90 characters", () => {
    for (const c of sampleCharacters) expect(c.hook.length, c.name).toBeLessThanOrEqual(90);
  });

  it("the hero lesson's math actually renders as math", () => {
    const tutorText = heroLesson.messages
      .filter((m) => m.from === "tutor")
      .map((m) => m.text)
      .join(" ");
    expect(parseRichText(tutorText).some((p) => p.type === "math")).toBe(true);
    expect(sampleCharacters.some((c) => c.id === heroLesson.tutorId)).toBe(true);
  });
});
