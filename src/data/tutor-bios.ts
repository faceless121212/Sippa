/**
 * Short factual biographies for the STEM tutors, shown on each tutor page under "Who was …?"
 * and as schema.org Person data. They let tutor pages rank for the scientist's name (e.g.
 * "leonhard euler": 9.9k searches/mo, KD 16; see docs/seo-guides-plan.md).
 *
 * Facts only, in a neutral encyclopaedic voice. The tutor's in-character voice lives in
 * characters-stem.ts. Uncertain ancient dates are marked "c." and kept as display text.
 */
import { biosA } from "./tutor-bios-a";
import { biosB } from "./tutor-bios-b";

export type TutorBio = {
  /** Display dates, e.g. "15 April 1707" or "c. 287 BC". */
  born: string;
  died: string;
  /** ISO dates for structured data; omit when the exact date is unknown. */
  birthDate?: string;
  deathDate?: string;
  birthPlace: string;
  /** Short noun phrases: "Euler's identity", "Graph theory". 3–5 items. */
  knownFor: string[];
  /** 150–300 words, paragraphs separated by a blank line. */
  bio: string;
  /** The English Wikipedia article (schema.org sameAs). */
  wikipedia: string;
  /** /guides slugs about this person's work. */
  guides: string[];
};

export const tutorBios: Record<string, TutorBio> = { ...biosA, ...biosB };

export function tutorBio(id: string): TutorBio | undefined {
  return tutorBios[id];
}
