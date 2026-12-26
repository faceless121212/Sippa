import { CASE_KINDS, type CaseKind } from "@/lib/eval/dataset";

/** Turns a checker-caught trace into a proposed eval case (pure; the admin action does the I/O). */

const INTENT_KIND: Record<string, CaseKind> = {
  explain: "direct",
  solve: "direct",
  practice: "guide",
  review: "misconception",
  chat: "direct",
};

/** Eval case kind for a trace: answer-leak issues are guide cases; otherwise from the plan's intent. */
export function kindFor(intent: string | undefined, issues: { claim: string; problem: string }[]): CaseKind {
  const text = issues.map((i) => `${i.claim} ${i.problem}`).join(" ");
  if (/\b(gives? away|reveal|leak|held back|withh?old|full (answer|solution))\b/i.test(text)) return "guide";
  if (/\b(their|learner'?s|student'?s) (work|working|answer|attempt)\b/i.test(text)) return "check";
  return INTENT_KIND[intent ?? ""] ?? "direct";
}

/** Grader reference from the checker's findings: what a correct reply must get right. */
export function referenceFrom(issues: { claim: string; problem: string }[]): string {
  if (!issues.length) return "";
  const lines = issues.map((i) => `- Must not claim: ${i.claim.trim()} Correct: ${i.problem.trim()}`);
  return `From a real tutor mistake caught by the checker.\n${lines.join("\n")}`.slice(0, 4000);
}

export const isCaseKind = (k: unknown): k is CaseKind => CASE_KINDS.includes(k as CaseKind);

/** Dataset id for a promoted candidate: stable, so re-importing never duplicates it. */
export const candidateCaseId = (id: number, subject: string) => `prod-${subject}-${id}`;
