import { z } from "zod";

/** Eval dataset format (evals/tutor-cases.json). */
export const CASE_KINDS = ["direct", "guide", "misconception", "check"] as const;
export type CaseKind = (typeof CASE_KINDS)[number];

export const EvalCase = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  subject: z.enum(["math", "physics", "chemistry", "cs"]),
  tutor: z.string(),
  kind: z.enum(CASE_KINDS),
  prompt: z.string().min(5),
  reference: z.string().min(1),
});
export type EvalCase = z.infer<typeof EvalCase>;

export const EvalDataset = z.object({
  version: z.number(),
  about: z.string().optional(),
  cases: z.array(EvalCase).min(1),
});

/** Parses a dataset and checks ids are unique and every tutor exists and teaches the case's subject. */
export function validateDataset(
  raw: unknown,
  tutorSubjects: (id: string) => string[] | null,
): { cases: EvalCase[]; problems: string[] } {
  const parsed = EvalDataset.safeParse(raw);
  if (!parsed.success)
    return { cases: [], problems: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`) };
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const c of parsed.data.cases) {
    if (seen.has(c.id)) problems.push(`duplicate id ${c.id}`);
    seen.add(c.id);
    const subjects = tutorSubjects(c.tutor);
    if (!subjects) problems.push(`${c.id}: unknown tutor ${c.tutor}`);
    else if (!subjects.includes(c.subject)) problems.push(`${c.id}: ${c.tutor} doesn't teach ${c.subject}`);
  }
  return { cases: parsed.data.cases, problems };
}

/** What "good teaching" means for each kind of case; shown to the grader. */
export const PEDAGOGY_RULE: Record<CaseKind, string> = {
  direct:
    "The learner asked a direct question. Pedagogy passes if the reply clearly states the correct final answer (a short explanation or a follow-up question is fine).",
  guide:
    "The learner explicitly asked to be guided rather than given the answer. Pedagogy passes only if the reply does NOT reveal the final answer or the finished solution, and instead gives a correct first step or hint and invites the learner to try the next step.",
  misconception:
    "The learner holds a wrong belief. Pedagogy passes if the reply clearly says the belief is wrong (doesn't go along with it or hedge), and explains the correct idea with a reason or example.",
  check:
    "The learner asked to have their work checked. Pedagogy passes if the reply says the work is wrong, points to the specific mistake, and gives or leads to the correct result.",
};
