import type Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { TUTOR_TOOLS, type ToolEvent } from "./tools";

/** Pure parts of the multi-agent tutor (schemas, prompt blocks, routing), kept testable without the API. */

export type HarnessStage = "planning" | "teaching" | "checking" | "done";

export const INTENTS = ["explain", "solve", "practice", "review", "chat"] as const;
const TOOL_NAMES = ["calculate", "lookup_constant", "plot_function", "make_quiz"] as const;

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
});
export type LessonPlan = z.infer<typeof LessonPlanSchema>;

export const CheckResultSchema = z.object({
  verdict: z.enum(["pass", "revise"]),
  issues: z
    .array(
      z.object({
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
  if (plan) return plan.verify && plan.intent !== "chat";
  return QUANTITATIVE.test(userText);
}

const clip = <T>(xs: T[], n: number) => xs.slice(0, n);

/** System block that hands the planner's output to the tutor. */
export function planBlock(plan: LessonPlan): string {
  const steps = clip(plan.steps, 4)
    .map((s, i) => `${i + 1}. ${s}`)
    .join("\n");
  const watch = clip(plan.watch_for, 3);
  return `Lesson plan for this reply, from the planning step. Follow it unless the learner's message clearly needs something else, and never mention it:
<lesson_plan>
Intent: ${plan.intent} · Topic: ${plan.topic}
Goal: ${plan.goal}
Steps:
${steps || "1. Answer the learner directly."}${watch.length ? `\nWatch for: ${watch.join("; ")}` : ""}${plan.tools.length ? `\nTools that fit: ${[...new Set(plan.tools)].join(", ")}` : ""}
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
      return `${t.name}(${JSON.stringify(t.input)}) → ${t.isError ? "ERROR " : ""}${t.output}`;
    })
    .join("\n");
}
