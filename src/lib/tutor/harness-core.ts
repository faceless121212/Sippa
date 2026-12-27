import type Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { TUTOR_TOOLS, type ToolEvent } from "./tools";

/** Pure parts of the multi-agent tutor (schemas, prompt blocks, routing), kept testable without the API. */

/** "reading" is client-side only: a homework photo is being read before the reply starts. */
export type HarnessStage = "reading" | "planning" | "teaching" | "checking" | "done";

export const INTENTS = ["explain", "solve", "practice", "review", "chat"] as const;
const TOOL_NAMES = ["calculate", "lookup_constant", "plot_function", "make_quiz", "show_steps"] as const;

export const LessonPlanSchema = z.object({
  intent: z.enum(INTENTS),
  topic: z.string().describe("1–4 words, lower case, e.g. 'chain rule'; 'general' for chat."),
  goal: z.string().describe("One sentence: what the learner can do after this reply."),
  steps: z.array(z.string()).describe("1–4 concrete teaching moves, in order."),
  watch_for: z.array(z.string()).describe("0–3 likely misconceptions."),
  tools: z.array(z.enum(TOOL_NAMES)).describe("Tutor tools that fit this reply."),
  verify: z
    .boolean()
    .describe("The reply states numbers, formulas, facts or a worked solution worth checking."),
  homework: z
    .boolean()
    .describe(
      "The learner wants help with a specific problem they must solve themselves (homework, an exercise, a photo).",
    ),
  ladder_step: z
    .number()
    .int()
    .min(0)
    .max(3)
    .describe("Hint ladder for homework: 0 nudge, 1 hint, 2 method, 3 one worked step. 0 when not homework."),
  student_error: z
    .object({
      topic: z.string().describe("1–4 words, lower case."),
      wrong: z.string().describe("What the learner said or did that is wrong, briefly."),
      correct: z.string().describe("The right answer or method, in one or two sentences."),
    })
    .nullable()
    .optional()
    .describe(
      "Only when the learner's latest message states a wrong answer, step or belief (for the mistake notebook). Null otherwise; a question is not an error.",
    ),
});
export type LessonPlan = z.infer<typeof LessonPlanSchema>;

/** What each rung of the hint ladder may reveal. The final answer is never on the ladder. */
export const LADDER = [
  "Nudge: ask a guiding question or point at what to look at. No method, no numbers worked out.",
  "Hint: name the idea or rule that applies and where to start, without applying it.",
  "Method: lay out the steps to take, letting the learner do the arithmetic and algebra.",
  "Worked step: work ONE step for them (the one they are stuck on), then hand back. Still not the final answer.",
] as const;

/** Did the learner try something since the last hint? Numbers, equations or "I got/think …". */
const ATTEMPT =
  /\d|=|\b(i (got|get|think|tried|did|have)|my (answer|working|attempt)|is it|so it'?s|then)\b/i;
export const looksLikeAttempt = (text: string) => ATTEMPT.test(text);

/**
 * Keeps the ladder honest whatever the planner says: one rung up at most per reply, and only
 * after the learner has attempted; without an attempt it stays where it was.
 */
export function clampLadder(plan: LessonPlan, previousStep: number | null, userText: string): LessonPlan {
  if (!plan.homework) return { ...plan, ladder_step: 0 };
  if (previousStep === null) return { ...plan, ladder_step: Math.min(plan.ladder_step, 1) };
  const cap = looksLikeAttempt(userText) ? previousStep + 1 : previousStep;
  return { ...plan, ladder_step: Math.max(0, Math.min(plan.ladder_step, cap, 3)) };
}

export const CheckResultSchema = z.object({
  verdict: z.enum(["pass", "revise"]),
  issues: z
    .array(
      z.object({
        kind: z
          .enum(["fact", "leak"])
          .describe(
            "fact: something wrong or misleading; leak: reveals more of the answer than the hint step allows.",
          ),
        claim: z.string().describe("The wrong or misleading part, quoted or paraphrased."),
        problem: z.string().describe("What is wrong and what is right, with the value you computed."),
      }),
    )
    .describe("Empty when the verdict is pass."),
  revised_reply: z
    .string()
    .nullable()
    .describe("The fixed reply when the verdict is revise; null otherwise."),
  quiz_ok: z
    .boolean()
    .nullable()
    .describe("False if a quiz card's marked answer is wrong; null with no quiz."),
});
export type CheckResult = z.infer<typeof CheckResultSchema>;

/** The checker re-derives with the calculator and reference data, never with the UI tools. */
export const CHECK_TOOLS = TUTOR_TOOLS.filter((t) => t.name === "calculate" || t.name === "lookup_constant");

/** Numbers, operators, units or formula words: worth checking even when the planner is unavailable. */
const QUANTITATIVE =
  /\d|[=+*/^√∫∑]|\b(solve|calculate|derive|prove|formula|equation|integral|derivative|how (many|much|fast|far)|what is the value)\b/i;

export function shouldVerify(plan: LessonPlan | null, userText: string): boolean {
  // Homework is always checked: for wrong facts and for giving the answer away.
  if (plan?.homework) return true;
  // A worked solution on the whiteboard is shown as-is, so it is always checked first.
  if (plan?.tools.includes("show_steps")) return true;
  if (plan) return plan.verify && plan.intent !== "chat";
  return QUANTITATIVE.test(userText);
}

const clip = <T>(xs: T[], n: number) => xs.slice(0, n);

/** System block that hands the planner's output to the tutor. */
export function planBlock(plan: LessonPlan, recall?: string | null): string {
  const steps = clip(plan.steps, 4)
    .map((s, i) => `${i + 1}. ${s}`)
    .join("\n");
  const watch = clip(plan.watch_for, 3);
  return `Lesson plan for this reply, from the planning step. Follow it unless the learner's message clearly needs something else, and never mention it:
<lesson_plan>
Intent: ${plan.intent} · Topic: ${plan.topic}
Goal: ${plan.goal}
Steps:
${steps || "1. Answer the learner directly."}${watch.length ? `\nWatch for: ${watch.join("; ")}` : ""}${plan.tools.length ? `\nTools that fit: ${[...new Set(plan.tools)].join(", ")}` : ""}${
    plan.homework
      ? `\nHomework: hint step ${plan.ladder_step} of 3. ${LADDER[plan.ladder_step]} Do not state the final answer. If they shared their working, find the FIRST line that goes wrong and ask about that line instead of re-solving from scratch.`
      : ""
  }${recall ? `\nWhat we know about this topic: ${recall}` : ""}
</lesson_plan>`;
}

/** Last few turns as plain text for the planner (it doesn't need tool blocks or the whole chat). */
export function transcriptForPlanner(messages: Anthropic.MessageParam[], turns = 8, maxChars = 1200): string {
  return messages
    .slice(-turns)
    .map((m) => {
      const text =
        typeof m.content === "string"
          ? m.content
          : m.content.map((b) => (b.type === "text" ? b.text : "")).join(" ");
      const who = m.role === "user" ? "Learner" : "Tutor";
      const t = text.trim();
      return `${who}: ${t.length > maxChars ? `${t.slice(0, maxChars)}…` : t}`;
    })
    .join("\n\n");
}

export function toolLogForChecker(tools: ToolEvent[]): string {
  if (!tools.length) return "(no tool calls)";
  return tools
    .map((t) => {
      if (t.data?.kind === "quiz") {
        const q = t.data;
        const opts = q.options.map(
          (o, i) => `${i === q.answerIndex ? "*" : " "} ${String.fromCharCode(65 + i)}. ${o}`,
        );
        return `make_quiz (shown as a card; * marks the answer):\n${q.question}\n${opts.join("\n")}\nExplanation: ${q.explanation}`;
      }
      if (t.data?.kind === "steps") {
        const st = t.data;
        const lines = st.steps.map((x, i) => `${i + 1}. ${x.text}${x.tex ? `  [${x.tex}]` : ""}`);
        return `show_steps (whiteboard shown to the learner, check every step and that it doesn't give away homework):\n${st.title}\n${lines.join("\n")}${st.answer ? `\nAnswer shown: ${st.answer}` : ""}`;
      }
      return `${t.name}(${JSON.stringify(t.input)}) → ${t.isError ? "ERROR " : ""}${t.output}`;
    })
    .join("\n");
}

// ───────────── homework photos ─────────────

export const HomeworkSchema = z.object({
  readable: z.boolean().describe("False if the photo shows no maths/science problem or can't be read."),
  subject: z.enum(["math", "physics", "chemistry", "cs", "other"]),
  problem_latex: z
    .string()
    .describe("The problem statement as written, maths in LaTeX (\\( \\) inline). Empty if unreadable."),
  student_work_steps: z
    .array(z.string())
    .describe(
      "The learner's own handwritten working, one line per step, in order, maths in LaTeX. Empty if none.",
    ),
  question_asked: z.string().describe("What they need to find or show, in one short sentence."),
});
export type HomeworkExtraction = z.infer<typeof HomeworkSchema>;

export const PHOTO_MARKER = "📷 [photo]";
const MAX_SAVED = 3900;

/**
 * The text saved as the user's message for a homework photo: the marker, their caption, and what
 * was read from the photo, so history, the planner and the checker all work from text.
 */
export function homeworkMessageText(caption: string, ex: HomeworkExtraction | null): string {
  const head = `${PHOTO_MARKER}${caption.trim() ? ` ${caption.trim()}` : ""}`;
  if (!ex || !ex.readable) return `${head}\n\n(I couldn't read a problem in the photo.)`.slice(0, MAX_SAVED);
  const steps = ex.student_work_steps.filter((x) => x.trim());
  const text = [
    head,
    "",
    `Problem: ${ex.problem_latex.trim()}`,
    ex.question_asked.trim() ? `Asked: ${ex.question_asked.trim()}` : "",
    steps.length
      ? `My working:\n${steps.map((x, i) => `${i + 1}. ${x.trim()}`).join("\n")}`
      : "No working yet.",
  ]
    .filter((x, i) => i < 2 || x)
    .join("\n");
  return text.length > MAX_SAVED ? `${text.slice(0, MAX_SAVED - 1)}…` : text;
}

/** Validates the model's extraction; anything malformed counts as unreadable. */
export function parseHomework(raw: unknown): HomeworkExtraction | null {
  const r = HomeworkSchema.safeParse(raw);
  return r.success ? r.data : null;
}

/** Note for the tutor about a learner's mastery and recent mistakes on the planned topic. */
export function recallNote(
  row: { mastery: number; mistakes: string[]; observations: number } | null,
): string | null {
  if (!row) return null;
  const mistakes = row.mistakes.length
    ? `; their recent mistakes here: ${row.mistakes.slice(0, 3).join(" | ")}`
    : "";
  return `mastery ${row.mastery}/100 over ${row.observations} session${row.observations === 1 ? "" : "s"}${mistakes}. Check for the same mistake again.`;
}

export type HomeworkImage = { base64: string; mediaType: "image/jpeg" | "image/png" | "image/webp" };

/** Puts the photo in front of the tutor too, on the latest user turn (stored history keeps only text). */
export function withImageOnLastUser(
  messages: Anthropic.MessageParam[],
  image: HomeworkImage,
): Anthropic.MessageParam[] {
  const i = messages.findLastIndex((m) => m.role === "user");
  if (i < 0) return messages;
  const m = messages[i];
  const text: Anthropic.ContentBlockParam[] =
    typeof m.content === "string" ? [{ type: "text", text: m.content }] : m.content;
  const content: Anthropic.ContentBlockParam[] = [
    { type: "image", source: { type: "base64", media_type: image.mediaType, data: image.base64 } },
    ...text,
  ];
  return [...messages.slice(0, i), { ...m, content }, ...messages.slice(i + 1)];
}
