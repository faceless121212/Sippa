import type { SubjectId } from "@/config/subjects";

/** Everyday questions per subject, shown as "Try asking" on a tutor's page. */
const BY_SUBJECT: Record<SubjectId, string[]> = {
  math: [
    "Explain the chain rule like I'm 15",
    "I keep getting quadratic equations wrong. Can you quiz me?",
    "Why does a negative times a negative make a positive?",
  ],
  physics: [
    "Why do heavy and light objects fall at the same speed?",
    "Help me draw a free body diagram for a box on a slope",
    "What actually is energy?",
  ],
  chemistry: [
    "How do I balance chemical equations?",
    "What is a mole, in plain words?",
    "Why are noble gases so unreactive?",
  ],
  cs: [
    "Explain recursion with a simple example",
    "How does binary search work?",
    "What is Big O notation and why does it matter?",
  ],
};

/**
 * Up to four one-tap questions for a tutor: one about their own work (from the bio),
 * then three for their main subject.
 */
export function tutorStarters(subject: SubjectId | undefined, knownFor?: readonly string[]): string[] {
  const own = knownFor?.[0] ? [`How did you come up with ${midSentence(knownFor[0])}?`] : [];
  return [...own, ...(subject ? BY_SUBJECT[subject] : BY_SUBJECT.math)].slice(0, 4);
}

/** "Laws of motion" → "laws of motion", but keep names: "Euler's identity", "Turing machine", "DNA". */
function midSentence(phrase: string): string {
  const p = phrase.replace(/\.$/, "");
  const first = p.split(/\s/)[0];
  const keep = first.includes("'") || first.includes("’") || /^[A-Z0-9]{2,}/.test(first) || NAMES.test(first);
  return keep ? p : p.charAt(0).toLowerCase() + p.slice(1);
}
/** First words that are names in the tutors' "known for" lists. */
const NAMES =
  /^(Turing|Boolean|Fourier|Gaussian|Maxwell|Newton|Euclid|Pascal|Fibonacci|Bernoulli|Kepler|Planck|Darwin|Mendel|Babbage|Hilbert|Riemann|Bayes|Lovelace|Analytical|Difference|Jacquard)/;
