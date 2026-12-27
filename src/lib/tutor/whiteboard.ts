import type { StepsData } from "./tools";

const MAX_QUOTE = 90;

/** The follow-up a learner sends by tapping "Why?" on a whiteboard step. */
export function whyStepMessage(steps: StepsData, index: number): string {
  const step = steps.steps[index];
  if (!step) return "Why does that step work?";
  const raw = (step.tex ? `$${step.tex}$` : step.text).replace(/\s+/g, " ").trim();
  // Never cut TeX in half: a long formula falls back to the step's sentence.
  const quote =
    raw.length <= MAX_QUOTE
      ? raw
      : step.text.length <= MAX_QUOTE
        ? step.text
        : `${step.text.slice(0, MAX_QUOTE - 1)}…`;
  return `Why step ${index + 1}: "${quote}"?`;
}

/** A whiteboard as plain text, for graders and logs that only see text. */
export function stepsAsText(steps: StepsData): string {
  const lines = steps.steps.map((s, i) => `${i + 1}. ${s.text}${s.tex ? ` $${s.tex}$` : ""}`);
  return `[Whiteboard: ${steps.title}]\n${lines.join("\n")}${steps.answer ? `\nAnswer: ${steps.answer}` : ""}`;
}
