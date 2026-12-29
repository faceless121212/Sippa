/**
 * Internal links into the guides, so search engines (and students) reach them from more than the
 * /guides index: tutor pages list guides for that tutor, and the landing page lists popular ones.
 * Pure: depends only on the guide content and the subject config.
 */
import type { SubjectId } from "@/config/subjects";
import { getGuide } from "@/content/guides";
import type { Guide } from "@/content/guides/types";

/**
 * Teaching guides per subject, most useful (highest search demand) first. App reviews and
 * study-method guides are left out: tutor pages link to the topic itself.
 */
export const SUBJECT_GUIDES: Record<SubjectId, string[]> = {
  math: [
    "how-to-find-mean-median-mode-range",
    "how-to-solve-quadratic-equations",
    "what-is-a-derivative",
    "is-calculus-hard",
    "what-is-a-logarithm",
    "how-to-find-z-score",
    "relative-frequency",
    "how-to-find-unit-rate",
    "what-is-an-integral",
    "what-is-a-limit-in-calculus",
    "chain-rule-explained",
    "how-to-solve-systems-of-equations",
    "how-to-solve-exponential-equations",
    "how-to-calculate-percentage",
    "how-to-evaluate-an-expression",
    "altitude-of-a-triangle",
    "unit-circle-explained",
    "what-is-trigonometry",
    "what-is-probability",
    "bayes-theorem-explained",
    "how-to-find-p-value",
    "mean-absolute-deviation",
    "descriptive-statistics",
    "null-hypothesis",
    "what-is-statistics",
    "what-is-calculus",
    "who-invented-calculus",
    "what-is-a-matrix",
    "what-is-a-vector",
    "what-is-a-prime-number",
    "what-is-pi",
    "pascals-triangle",
    "eulers-identity",
    "riemann-hypothesis-explained",
    "scientific-notation",
    "is-statistics-hard",
    "is-linear-algebra-hard",
    "order-of-math-classes",
    "famous-mathematicians",
  ],
  physics: [
    "projectile-motion",
    "what-is-impulse",
    "work-and-power-physics",
    "how-to-find-tension",
    "scalar-vs-vector",
    "free-body-diagrams",
    "what-is-momentum",
    "what-is-energy",
    "what-is-torque",
    "physics-formulas",
    "ohms-law",
    "what-is-gravity",
    "keplers-laws",
    "simple-harmonic-motion",
    "what-is-a-wave",
    "doppler-effect",
    "what-is-electricity",
    "what-is-magnetism",
    "what-is-thermodynamics",
    "archimedes-principle",
    "plancks-constant",
    "quantum-physics-for-beginners",
    "theory-of-relativity-explained",
    "what-is-a-black-hole",
    "what-is-radioactivity",
    "half-life-explained",
    "rutherford-gold-foil-experiment",
    "noethers-theorem",
    "is-physics-hard",
    "famous-physicists",
  ],
  chemistry: [
    "how-to-balance-chemical-equations",
    "what-is-stoichiometry",
    "how-to-find-percent-yield",
    "how-to-calculate-molarity",
    "limiting-reactant",
    "types-of-chemical-reactions",
    "what-is-a-chemical-reaction",
    "ionic-vs-covalent-bonds",
    "periodic-trends",
    "what-is-ph",
    "what-is-a-buffer-in-chemistry",
    "avogadros-number",
    "significant-figures-rules",
    "dimensional-analysis-chemistry",
    "what-is-an-atom",
    "what-is-an-isotope",
    "dalton-atomic-theory",
    "rutherford-gold-foil-experiment",
    "what-is-radioactivity",
    "half-life-explained",
    "how-to-study-organic-chemistry",
    "is-chemistry-hard",
    "is-organic-chemistry-hard",
    "famous-chemists",
  ],
  cs: [
    "what-is-an-algorithm",
    "big-o-notation",
    "what-is-recursion",
    "binary-explained",
    "boolean-algebra",
    "how-do-computers-work",
    "what-is-a-turing-machine",
    "turing-test",
    "what-is-computer-science",
    "how-to-learn-programming",
    "is-coding-hard-to-learn",
    "is-python-hard-to-learn",
    "how-long-does-it-take-to-learn-python",
  ],
};

/** Popular how-tos for the landing page and footer: high search demand, spread across subjects. */
export const POPULAR_GUIDES = [
  "how-to-find-mean-median-mode-range",
  "how-to-balance-chemical-equations",
  "what-is-a-derivative",
  "projectile-motion",
  "what-is-stoichiometry",
  "how-to-solve-quadratic-equations",
  "what-is-impulse",
  "how-to-find-z-score",
  "is-calculus-hard",
  "what-is-a-logarithm",
  "relative-frequency",
  "how-to-find-unit-rate",
];

const strip = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** The word a guide would use for the tutor: "Hypatia of Alexandria" → Hypatia, "Isaac Newton" → Newton. */
export function tutorSurname(name: string): string {
  const words = strip(name)
    .replace(/\s+of\s+.*$/i, "")
    .trim()
    .split(/\s+/);
  return words[words.length - 1];
}

const has = (word: string, text: string) => new RegExp(`\\b${word}\\b`, "i").test(strip(text));

/**
 * Up to `max` guides for a tutor: first guides about them (name in the title or intro), then
 * guides in their subjects that mention them, then their subjects' most useful guides.
 */
export function tutorGuides(name: string, subjectIds: SubjectId[], max = 6): Guide[] {
  const word = tutorSurname(name);
  const pool = [...new Set(subjectIds.flatMap((s) => SUBJECT_GUIDES[s]))]
    .map(getGuide)
    .filter((g): g is Guide => g !== undefined);
  const about = pool.filter((g) => has(word, `${g.title} ${g.dek}`));
  const mentions = pool.filter((g) => !about.includes(g) && has(word, g.body));
  const rest = pool.filter((g) => !about.includes(g) && !mentions.includes(g));
  // The main subject's top guides come before mentions of the tutor in passing.
  const primary = subjectIds[0] ? rest.filter((g) => SUBJECT_GUIDES[subjectIds[0]].includes(g.slug)) : rest;
  return [...about, ...mentions.slice(0, 2), ...primary, ...mentions.slice(2), ...rest]
    .filter((g, i, all) => all.indexOf(g) === i)
    .slice(0, max);
}

/** The subject a guide teaches, from SUBJECT_GUIDES (first match), or undefined for general guides. */
export function guideSubject(slug: string): SubjectId | undefined {
  return (Object.keys(SUBJECT_GUIDES) as SubjectId[]).find((s) => SUBJECT_GUIDES[s].includes(slug));
}
