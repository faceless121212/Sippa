import { describe, expect, it } from "vitest";
import { isStemCharacter } from "@/config/subjects";
import { checkDraft } from "./rules";
import {
  isTutorDraft,
  LEVELS,
  STYLES,
  TUTOR_CATEGORY,
  tutorFromGenerated,
  tutorIdea,
  tutorInputSchema,
  type Generated,
  type TutorInput,
} from "./schema";

const input: TutorInput = {
  subject: "physics",
  specialty: "mechanics and forces",
  level: "highschool",
  style: "socratic",
  traits: ["Patient", "Witty", "Precise"],
};

const generated: Generated = {
  refusal_reason: null,
  name: "Dr. Ada Okafor",
  age: 46,
  gender: "female",
  short_hook: "Forces, friction and falling apples, one question at a time.",
  description: "A former aerospace engineer who now teaches mechanics.",
  personality_traits: ["Calm", "Curious", "Funny", "Sharp"],
  speaking_style: "Short sentences and lots of everyday examples.",
  backstory: "Spent ten years testing landing gear before switching to teaching.",
  first_message: "What's a force you've felt today? Let's start there.",
  example_dialogues: [
    { user: "What is $F = ma$?", character: "What happens to $a$ if you double $F$ and keep $m$ fixed?" },
    { user: "Why do I slide on ice?", character: "Less friction. What does friction push against?" },
  ],
  tags: ["Physics", "Scientists", "Not-a-tag", "Mathematics"],
  famous_type: "historical",
  historical_died_year: 1900,
  visual_prompt: "short natural hair, glasses, navy blazer, chalkboard with vectors",
};

describe("tutor creator mapping", () => {
  const draft = tutorFromGenerated(generated, input);

  it("stores tutors as an original famous/inspired persona with the subject tag first", () => {
    expect(draft.category).toBe(TUTOR_CATEGORY);
    expect(draft.famousType).toBe("inspired");
    expect(draft.historicalDiedYear).toBeNull();
    expect(draft.tags[0]).toBe("Physics");
    expect(draft.tags).not.toContain("Mathematics"); // one subject per tutor
    expect(draft.tags).not.toContain("Not-a-tag");
    expect(isTutorDraft(draft)).toBe(true);
    expect(isStemCharacter({ category: draft.category, tags: draft.tags })).toBe(true);
  });

  it("writes level and teaching style into description and speaking style", () => {
    expect(draft.description).toContain("mechanics and forces");
    expect(draft.description).toContain(LEVELS.find((l) => l.id === "highschool")!.text);
    expect(draft.speakingStyle.startsWith(STYLES.find((s) => s.id === "socratic")!.text)).toBe(true);
  });

  it("uses the chosen traits and a preferred name, never flirtiness", () => {
    expect(draft.traits).toEqual(input.traits);
    expect(draft.dials.flirtiness).toBe(0);
    expect(tutorFromGenerated(generated, { ...input, name: "Professor Vega" }).name).toBe("Professor Vega");
  });

  it("passes the creator rules for every level (no school-age wording in level text)", () => {
    for (const l of LEVELS)
      expect(checkDraft(tutorFromGenerated(generated, { ...input, level: l.id }))).toEqual([]);
  });

  it("is not a tutor without a subject tag or as another category", () => {
    expect(isTutorDraft({ ...draft, tags: ["Scientists"] })).toBe(false);
    expect(isTutorDraft({ ...draft, category: "friend" })).toBe(false);
    expect(isTutorDraft({ ...draft, famousType: "historical" })).toBe(false);
  });

  it("validates input: 3–5 traits, known subject, level and style", () => {
    expect(tutorInputSchema.safeParse(input).success).toBe(true);
    expect(tutorInputSchema.safeParse({ ...input, traits: ["A", "B"] }).success).toBe(false);
    expect(tutorInputSchema.safeParse({ ...input, traits: ["A", "B", "C", "D", "E", "F"] }).success).toBe(
      false,
    );
    expect(tutorInputSchema.safeParse({ ...input, subject: "history" }).success).toBe(false);
    expect(tutorInputSchema.safeParse({ ...input, style: "flirty" }).success).toBe(false);
  });

  it("builds the model's idea text from the choices", () => {
    const idea = tutorIdea({ ...input, backstory: "a retired rocket engineer" });
    expect(idea).toContain("Subject: Physics");
    expect(idea).toContain("Teaching style: Socratic questions");
    expect(idea).toContain("Backstory notes: a retired rocket engineer");
  });
});
