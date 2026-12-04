import type { SubjectId } from "@/config/subjects";
import { subjectById } from "@/config/subjects";
import { characterById, type Character } from "./characters";

/**
 * Landing-page data. Characters come from the seed roster in `characters.ts`
 * (history's great scientists, by subject).
 */

export type SampleCharacter = Pick<
  Character,
  "id" | "name" | "age" | "category" | "famousType" | "hook" | "tags" | "messages"
>;

const pick = (ids: string[]): SampleCharacter[] => ids.map((id) => characterById(id)!);

/** Tutors shown per subject on the landing page's subject picker (4 each). */
const BY_SUBJECT: Record<SubjectId, string[]> = {
  math: ["leonhard-euler", "srinivasa-ramanujan", "hypatia", "carl-friedrich-gauss"],
  physics: ["isaac-newton", "galileo-galilei", "michael-faraday", "nikola-tesla"],
  chemistry: ["marie-curie", "dmitri-mendeleev", "antoine-lavoisier", "john-dalton"],
  cs: ["alan-turing", "ada-lovelace", "george-boole", "charles-babbage"],
};

export const tutorsBySubject = (subject: SubjectId): SampleCharacter[] => pick(BY_SUBJECT[subject]);

/** Every tutor that appears on the landing page. */
export const sampleCharacters: SampleCharacter[] = (Object.keys(BY_SUBJECT) as SubjectId[]).flatMap(
  tutorsBySubject,
);

/** "Staff picks": one or two per subject. */
export const hotThisWeek: SampleCharacter[] = pick([
  "isaac-newton",
  "marie-curie",
  "alan-turing",
  "leonhard-euler",
  "ada-lovelace",
  "srinivasa-ramanujan",
]);

/** The sample lesson in the hero: a short exchange that shows how a tutor teaches. */
export const heroLesson = {
  tutorId: "isaac-newton",
  subject: subjectById("physics")!,
  messages: [
    { from: "user", text: "A ball is thrown up at 20 m/s. How high does it go?" },
    {
      from: "tutor",
      text: "Let us reason before we calculate. At the top, what is the ball's speed?",
    },
    { from: "user", text: "Zero?" },
    {
      from: "tutor",
      text: "Precisely. So use $v^2 = u^2 - 2gh$ with $v = 0$: $h = \\frac{u^2}{2g} = \\frac{20^2}{2 \\times 9.8} \\approx 20.4\\,\\text{m}$. Shall we try one where it's thrown at an angle?",
    },
  ],
} as const;

// ---- Why Sippa ----

export const whySippa = [
  { icon: "brain", title: "Remembers you", body: "Your weak spots, your exam date, what you've mastered." },
  {
    icon: "sparkles",
    title: "Guides, not just answers",
    body: "Step by step, until you can do it yourself.",
  },
  { icon: "lock", title: "Private", body: "Never used for ads. Delete anytime." },
] as const;

// ---- FAQ ----

export const faqs = [
  {
    q: "What is Sippa?",
    a: "A study companion for Math, Physics, Chemistry and Computer Science. You learn from AI portrayals of history's great scientists — Newton, Curie, Euler, Turing and more.",
  },
  {
    q: "Will it just give me the answer?",
    a: "Only if you ask. By default your tutor guides you step by step and checks your working, so you can solve the next one yourself.",
  },
  {
    q: "Are the scientists real people?",
    a: "They are AI characters inspired by real scientists who died long ago — never living people. They teach today's science, not the science of their time.",
  },
  {
    q: "Can it make mistakes?",
    a: "Yes — like any AI. Tutors show their steps so you can follow and check them. Double-check anything important, like exam answers.",
  },
  {
    q: "Is Sippa free?",
    a: "Yes — 30 messages a day. Plus removes the limits.",
  },
  {
    q: "Who can use Sippa?",
    a: "Adults 18+ — university students, adult learners and anyone curious.",
  },
  {
    q: "Can I delete my data?",
    a: "Yes. Export or delete everything in Settings, anytime.",
  },
];
