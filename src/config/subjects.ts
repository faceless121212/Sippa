/**
 * The four STEM subjects Sippa teaches (pivot 2026-12: Sippa is a STEM study companion —
 * you pick a subject and learn it from one of history's great scientists).
 *
 * Each subject is stored on a character as a tag (`tag` below), so filtering by subject uses
 * the existing tags column and needs no database migration.
 */
export type SubjectId = "math" | "physics" | "chemistry" | "cs";

export type Subject = {
  id: SubjectId;
  label: string;
  /** Tag stored on characters and used in Explore links (?tag=…). */
  tag: string;
  emoji: string;
  blurb: string;
  /** Topics shown on the subject picker and used in SEO copy. */
  topics: string[];
};

export const subjects: Subject[] = [
  {
    id: "math",
    label: "Math",
    tag: "Mathematics",
    emoji: "📐",
    blurb: "Algebra to calculus, one step at a time.",
    topics: ["Algebra", "Geometry", "Calculus", "Probability", "Number theory"],
  },
  {
    id: "physics",
    label: "Physics",
    tag: "Physics",
    emoji: "🪐",
    blurb: "Forces, energy, light and electricity.",
    topics: ["Mechanics", "Electricity", "Magnetism", "Waves & light", "Astronomy"],
  },
  {
    id: "chemistry",
    label: "Chemistry",
    tag: "Chemistry",
    emoji: "⚗️",
    blurb: "Atoms, reactions and the periodic table.",
    topics: ["Atoms", "Periodic table", "Reactions", "Stoichiometry", "Radioactivity"],
  },
  {
    id: "cs",
    label: "Computer Science",
    tag: "Computer Science",
    emoji: "💻",
    blurb: "Logic, algorithms and how computers think.",
    topics: ["Logic", "Algorithms", "Programming", "Computability", "Binary"],
  },
];

export const subjectTags: string[] = subjects.map((s) => s.tag);

export const subjectById = (id: string) => subjects.find((s) => s.id === id);
export const subjectByTag = (tag: string) => subjects.find((s) => s.tag === tag);

/** The subjects a character teaches, from its tags — main subject (first listed) first. */
export function subjectsOf(tags: readonly string[]): Subject[] {
  return tags.map(subjectByTag).filter((s): s is Subject => Boolean(s));
}

/**
 * Is this one of Sippa's STEM tutors? Since the pivot, only these are shown anywhere people
 * discover characters (Explore, Home, Moments, search, sitemap). Pre-pivot characters stay in
 * the database so old chats keep working, but are never surfaced.
 * Database queries apply the same rule with `.eq("category", "famous").overlaps("tags", subjectTags)`.
 */
export function isStemCharacter(c: { category: string; tags?: readonly string[] | null }): boolean {
  return c.category === "famous" && (c.tags ?? []).some((t) => subjectTags.includes(t));
}
