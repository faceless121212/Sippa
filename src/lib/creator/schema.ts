import { z } from "zod";
import { categories, genreTags, type CategoryId } from "@/config/categories";
import { subjects, subjectTags, type SubjectId } from "@/config/subjects";

/** Every tag a creator may use (subject tags first: every tutor carries one). */
export const ALLOWED_TAGS = Array.from(
  new Set([...subjectTags, ...categories.flatMap((c) => c.subTags), ...genreTags]),
);

// ───────────── tutor creator input (pivot 2026-12: user-made tutors, not roleplay characters) ─────────────

/**
 * User-made tutors are stored as category "famous" with famous_type "inspired" (an original,
 * fictional persona) plus a subject tag: that is what `isStemCharacter` requires, so they show
 * up next to the built-in tutors. No database change was needed.
 */
export const TUTOR_CATEGORY = "famous" as const satisfies CategoryId;
export const TUTOR_FAMOUS_TYPE = "inspired" as const;

export const LEVELS = [
  { id: "beginner", label: "Beginner", text: "complete beginners, starting from the basics" },
  // Worded without "high school": the minor-safety checks block school wording on characters.
  { id: "highschool", label: "High school", text: "pre-university learners (algebra-to-precalculus level)" },
  { id: "university", label: "University", text: "university students and self-learners at degree level" },
] as const;
export type LevelId = (typeof LEVELS)[number]["id"];

export const STYLES = [
  {
    id: "socratic",
    label: "Socratic questions",
    text: "Teaches by asking guiding questions and lets the learner find each step.",
  },
  {
    id: "explainer",
    label: "Step-by-step explainer",
    text: "Explains clearly in small numbered steps with a worked example.",
  },
  {
    id: "challenge",
    label: "Challenge me",
    text: "Sets harder problems, pushes for rigour and asks the learner to justify every step.",
  },
  {
    id: "coach",
    label: "Encouraging coach",
    text: "Warm and patient, celebrates progress and breaks problems into confidence-building wins.",
  },
] as const;
export type StyleId = (typeof STYLES)[number]["id"];

export const TRAIT_OPTIONS = [
  "Patient",
  "Witty",
  "Rigorous",
  "Warm",
  "Enthusiastic",
  "Calm",
  "Direct",
  "Curious",
  "Playful",
  "Precise",
] as const;

const subjectIds = subjects.map((s) => s.id) as [SubjectId, ...SubjectId[]];

export const tutorInputSchema = z.object({
  subject: z.enum(subjectIds),
  specialty: z.string().trim().min(2).max(80),
  level: z.enum(LEVELS.map((l) => l.id) as [LevelId, ...LevelId[]]),
  style: z.enum(STYLES.map((s) => s.id) as [StyleId, ...StyleId[]]),
  traits: z.array(z.string().trim().min(1).max(30)).min(3).max(5),
  name: z.string().trim().max(60).optional(),
  backstory: z.string().trim().max(400).optional(),
});
export type TutorInput = z.infer<typeof tutorInputSchema>;

/** The idea text handed to the model (all user-written parts are treated as data). */
export function tutorIdea(t: TutorInput): string {
  const subject = subjects.find((s) => s.id === t.subject)!;
  const level = LEVELS.find((l) => l.id === t.level)!;
  const style = STYLES.find((s) => s.id === t.style)!;
  return [
    `Subject: ${subject.tag}`,
    `Specialty: ${t.specialty}`,
    `Learners: ${level.text}`,
    `Teaching style: ${style.label} — ${style.text}`,
    `Personality: ${t.traits.join(", ")}`,
    t.name ? `Preferred name: ${t.name}` : "",
    t.backstory ? `Backstory notes: ${t.backstory}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/** True when a draft is shaped like a tutor that will appear in the app. */
export function isTutorDraft(d: Pick<Draft, "category" | "famousType" | "tags">): boolean {
  return (
    d.category === TUTOR_CATEGORY &&
    d.famousType === TUTOR_FAMOUS_TYPE &&
    d.tags.some((t) => subjectTags.includes(t))
  );
}

/**
 * Shape the model must return (structured output). Kept free of min/max
 * constraints — those are enforced afterwards by `draftSchema` + `checkDraft`.
 */
export const generatedSchema = z.object({
  refusal_reason: z.string().nullable(),
  name: z.string(),
  age: z.number().int().nullable(),
  gender: z.enum(["male", "female", "nonbinary"]),
  short_hook: z.string(),
  description: z.string(),
  personality_traits: z.array(z.string()),
  speaking_style: z.string(),
  backstory: z.string(),
  first_message: z.string(),
  example_dialogues: z.array(z.object({ user: z.string(), character: z.string() })),
  tags: z.array(z.string()),
  famous_type: z.enum(["historical", "inspired"]).nullable(),
  historical_died_year: z.number().int().nullable(),
  visual_prompt: z.string(),
});
export type Generated = z.infer<typeof generatedSchema>;

export const dialsSchema = z.object({
  warmth: z.number().int().min(0).max(100),
  humor: z.number().int().min(0).max(100),
  flirtiness: z.number().int().min(0).max(100),
  talkativeness: z.number().int().min(0).max(100),
});
export type Dials = z.infer<typeof dialsSchema>;
export const DEFAULT_DIALS: Dials = { warmth: 60, humor: 50, flirtiness: 40, talkativeness: 50 };

/** What the tune step edits and the save step stores. */
export const draftSchema = z.object({
  category: z.enum(["lover", "friend", "famous"]),
  famousType: z.enum(["historical", "inspired"]).nullable(),
  historicalDiedYear: z.number().int().nullable(),
  name: z.string().trim().min(1).max(60),
  age: z.number().int().min(18).max(120).nullable(),
  gender: z.enum(["male", "female", "nonbinary"]),
  hook: z.string().trim().min(1).max(90),
  description: z.string().trim().min(1).max(600),
  traits: z.array(z.string().trim().min(1).max(30)).min(3).max(6),
  speakingStyle: z.string().trim().min(1).max(300),
  backstory: z.string().trim().min(1).max(1000),
  firstMessage: z.string().trim().min(1).max(500),
  exampleDialogues: z
    .array(
      z.object({ user: z.string().trim().min(1).max(300), character: z.string().trim().min(1).max(400) }),
    )
    .min(2)
    .max(3),
  tags: z.array(z.string()).max(6),
  visualPrompt: z.string().trim().min(1).max(500),
  dials: dialsSchema,
});
export type Draft = z.infer<typeof draftSchema>;

/**
 * A generated tutor: always an original persona, tagged with its subject, with the chosen level
 * and teaching style written into description and speaking style (they drive the chat prompt).
 */
export function tutorFromGenerated(g: Generated, t: TutorInput): Draft {
  const subject = subjects.find((s) => s.id === t.subject)!;
  const level = LEVELS.find((l) => l.id === t.level)!;
  const style = STYLES.find((s) => s.id === t.style)!;
  const base = fromGenerated(g, TUTOR_CATEGORY);
  const levelLine = `Teaches ${t.specialty} to ${level.text}.`;
  return {
    ...base,
    famousType: TUTOR_FAMOUS_TYPE,
    historicalDiedYear: null,
    name: (t.name || base.name).slice(0, 60),
    description: `${base.description} ${levelLine}`.trim().slice(0, 600),
    speakingStyle: `${style.text} ${base.speakingStyle}`.trim().slice(0, 300),
    traits: t.traits.length >= 3 ? t.traits.slice(0, 6) : base.traits,
    tags: [subject.tag, ...base.tags.filter((x) => x !== subject.tag && !subjectTags.includes(x))].slice(
      0,
      6,
    ),
    dials: { ...base.dials, flirtiness: 0 },
  };
}

export function fromGenerated(g: Generated, category: CategoryId): Draft {
  return {
    category,
    famousType: category === "famous" ? (g.famous_type ?? "inspired") : null,
    historicalDiedYear: category === "famous" ? g.historical_died_year : null,
    name: g.name.trim().slice(0, 60),
    age: g.age,
    gender: g.gender,
    hook: g.short_hook.trim().slice(0, 90),
    description: g.description.trim().slice(0, 600),
    traits: g.personality_traits.slice(0, 6).map((t) => t.trim().slice(0, 30)),
    speakingStyle: g.speaking_style.trim().slice(0, 300),
    backstory: g.backstory.trim().slice(0, 1000),
    firstMessage: g.first_message.trim().slice(0, 500),
    exampleDialogues: g.example_dialogues.slice(0, 3),
    tags: g.tags.filter((t) => ALLOWED_TAGS.includes(t)).slice(0, 6),
    visualPrompt: g.visual_prompt.trim().slice(0, 500),
    dials: { ...DEFAULT_DIALS, flirtiness: category === "lover" ? 50 : 0 },
  };
}

// ───────────── quiz (step 2 alternative) ─────────────

export type QuizQuestion = { id: string; label: string; multi?: boolean; options: string[] };

export const QUIZ: Record<CategoryId, QuizQuestion[]> = {
  lover: [
    {
      id: "vibe",
      label: "What's the vibe?",
      options: ["Cosy", "Mysterious", "Playful", "Elegant", "Adventurous", "Moody"],
    },
    {
      id: "traits",
      label: "Personality",
      multi: true,
      options: ["Kind", "Teasing", "Shy", "Confident", "Protective", "Sarcastic", "Loyal", "Dramatic"],
    },
    {
      id: "talk",
      label: "How do they talk?",
      options: ["Soft-spoken", "Witty & dry", "Flirty", "Formal", "Poetic", "Blunt"],
    },
    {
      id: "setting",
      label: "Where do you meet?",
      options: ["Coffee shop", "Office", "Rooftop bar", "Bookshop", "Beach town", "Fantasy kingdom"],
    },
    {
      id: "relation",
      label: "Who are they to you?",
      options: ["New crush", "Rival", "Old flame", "Fake date", "Neighbour", "Travel companion"],
    },
  ],
  friend: [
    {
      id: "vibe",
      label: "What's the vibe?",
      options: ["Cosy", "Chaotic", "Chill", "Nerdy", "Sporty", "Artsy"],
    },
    {
      id: "traits",
      label: "Personality",
      multi: true,
      options: ["Kind", "Funny", "Honest", "Hype", "Wise", "Patient", "Goofy", "Organised"],
    },
    {
      id: "talk",
      label: "How do they talk?",
      options: ["Soft-spoken", "Witty & dry", "Loud & excited", "Straight-talking", "Gentle", "Punny"],
    },
    {
      id: "setting",
      label: "Where do you hang out?",
      options: ["Coffee shop", "Gaming night", "Library", "Gym", "Kitchen", "Road trip"],
    },
    {
      id: "relation",
      label: "Who are they to you?",
      options: ["Best friend", "Mentor", "Study buddy", "Gaming buddy", "Travel buddy", "Neighbour"],
    },
  ],
  famous: [
    {
      id: "vibe",
      label: "Which era?",
      options: ["Ancient world", "Renaissance", "1700s", "1800s", "Early 1900s", "Myth & legend"],
    },
    {
      id: "traits",
      label: "Personality",
      multi: true,
      options: ["Wise", "Witty", "Stern", "Passionate", "Curious", "Theatrical", "Humble", "Proud"],
    },
    {
      id: "talk",
      label: "How do they talk?",
      options: ["Grand & formal", "Plain-spoken", "Poetic", "Witty", "Teacherly", "Mysterious"],
    },
    {
      id: "setting",
      label: "Field",
      options: ["Science", "Art", "Music", "Philosophy", "Leadership", "Literature"],
    },
    {
      id: "relation",
      label: "What do you want from them?",
      options: ["Life advice", "A good story", "Debate", "Teach me", "Motivation", "Just chat"],
    },
  ],
};

export function quizToDescription(category: CategoryId, answers: Record<string, string[]>): string {
  const q = QUIZ[category];
  return q
    .map((question) => {
      const a = (answers[question.id] ?? []).filter((x) => question.options.includes(x));
      return a.length ? `${question.label} ${a.join(", ")}` : "";
    })
    .filter(Boolean)
    .join(". ");
}
