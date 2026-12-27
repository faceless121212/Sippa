import { subjectsOf, type SubjectId } from "@/config/subjects";
import { stemCharacters } from "@/data/characters-stem";
import type { Guide } from "@/content/guides/types";
import { pickTutor, type LessonDay } from "./path-core";

/**
 * "Practise this with a tutor" on a guide page: which tutor, which topic, and the 5-minute
 * lesson that opens the chat. The tutor is the first one the guide itself links to; otherwise
 * the subject is guessed from the guide's keywords.
 */

const SUBJECT_WORDS: [SubjectId, RegExp][] = [
  ["cs", /\b(code|coding|program|python|algorithm|recursion|binary|big-o|computer|turing|boolean)/i],
  [
    "chemistry",
    /\b(chem|molar|mole|stoichiometr|reactant|yield|bond|isotope|atom|ph\b|buffer|periodic|reaction|avogadro)/i,
  ],
  [
    "physics",
    /\b(physic|force|motion|energy|momentum|gravity|wave|ohm|electric|magnet|torque|relativity|quantum|black hole|doppler|planck|kepler|thermo|archimedes)/i,
  ],
  ["math", /./],
];

const stemIds = new Set(stemCharacters.map((c) => c.id));

export function guideSubject(g: Pick<Guide, "keyword" | "title" | "slug">): SubjectId {
  const text = `${g.keyword} ${g.title} ${g.slug}`;
  return SUBJECT_WORDS.find(([, re]) => re.test(text))![0];
}

/** Topic name for the lesson: the guide's keyword without question words. */
export function guideTopic(keyword: string): string {
  return keyword
    .toLowerCase()
    .replace(/^(what is|what are|how to|how do|is|who invented)\s+(an?\s+|the\s+)?/, "")
    .replace(/\s+(explained|for beginners|hard|hard to learn)$/, "")
    .trim()
    .slice(0, 60);
}

/** Only concept pages get a lesson CTA; reviews and comparisons are about products. */
export function guideLesson(g: Guide): LessonDay | null {
  if (g.kind !== "explainer" && g.kind !== "howto") return null;
  const linked = [...g.body.matchAll(/\/app\/c\/([a-z0-9-]+)/g)]
    .map((m) => m[1])
    .find((id) => stemIds.has(id));
  const linkedTutor = linked ? stemCharacters.find((c) => c.id === linked) : undefined;
  const subject = linkedTutor ? subjectsOf(linkedTutor.tags)[0].id : guideSubject(g);
  const topic = guideTopic(g.keyword);
  return {
    subject,
    topic,
    objective: `Understand ${topic} well enough to solve one problem on your own.`,
    tutor_id: linked ?? pickTutor(subject),
    steps: [
      `Check what the learner took from the guide "${g.title}" and clear up anything unclear.`,
      `Work one example of ${topic} together, letting the learner do each step.`,
      `Give a similar problem for the learner to solve alone, with a hint only if they ask.`,
    ],
    check_question: `Explain ${topic} in your own words, then solve the problem I gave you.`,
    review: false,
  };
}
