import { describe, expect, it } from "vitest";
import { guides } from "@/content/guides";
import { stemCharacters } from "@/data/characters-stem";
import { guideLesson, guideSubject, guideTopic } from "./guide-lesson";
import { tutorsFor } from "./path-core";

describe("guide lessons", () => {
  it("cleans the keyword into a topic", () => {
    expect(guideTopic("what is a derivative")).toBe("derivative");
    expect(guideTopic("how to balance chemical equations")).toBe("balance chemical equations");
    expect(guideTopic("chain rule explained")).toBe("chain rule");
    expect(guideTopic("is calculus hard")).toBe("calculus");
  });
  it("guesses the subject from keywords", () => {
    expect(guideSubject({ keyword: "what is recursion", title: "", slug: "" })).toBe("cs");
    expect(guideSubject({ keyword: "how to calculate molarity", title: "", slug: "" })).toBe("chemistry");
    expect(guideSubject({ keyword: "ohm's law", title: "", slug: "" })).toBe("physics");
    expect(guideSubject({ keyword: "unit circle", title: "", slug: "" })).toBe("math");
  });
  it("gives every concept guide a valid tutor, and none to product reviews", () => {
    const ids = new Set(stemCharacters.map((c) => c.id));
    for (const g of guides) {
      const l = guideLesson(g);
      if (g.kind === "explainer" || g.kind === "howto") {
        expect(l, g.slug).not.toBeNull();
        expect(ids.has(l!.tutor_id), g.slug).toBe(true);
        expect(l!.topic.length, g.slug).toBeGreaterThan(1);
      } else expect(l, g.slug).toBeNull();
    }
  });
  it("prefers the tutor the guide links to", () => {
    const ohm = guideLesson(guides.find((g) => g.slug === "ohms-law")!)!;
    expect(ohm.tutor_id).toBe("michael-faraday");
    expect(tutorsFor(ohm.subject)).toContain("michael-faraday");
  });
});
