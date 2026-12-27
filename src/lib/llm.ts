import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import type { ToolResult } from "@/lib/tutor/tools";

type ToolData = NonNullable<ToolResult["data"]>;

/**
 * Provider wrapper (spec §8). Chat streams text deltas; `complete` is for
 * short background jobs (summaries, moderation). Model names come from env.
 * Without ANTHROPIC_API_KEY, a clearly-labelled demo provider is used in
 * development so the UI can be exercised; production refuses instead.
 */

export const CHAT_MODEL = process.env.LLM_CHAT_MODEL || "claude-sonnet-5";
export const FAST_MODEL = process.env.LLM_FAST_MODEL || "claude-haiku-4-5";

export type ChatRequest = {
  system: Anthropic.TextBlockParam[];
  messages: Anthropic.MessageParam[];
  model?: string;
  maxTokens?: number;
  signal?: AbortSignal;
  /** Client-side tools the model may call before answering (tutor calculator etc.). */
  tools?: {
    defs: Anthropic.Tool[];
    run: (name: string, input: unknown) => Promise<{ content: string; isError?: boolean; data?: ToolData }>;
  };
  /** Called after each tool call, e.g. to show "checked ✓", a graph or a quiz card in the chat. */
  onTool?: (ev: { name: string; input: unknown; output: string; isError: boolean; data?: ToolData }) => void;
  /** Token usage of each round, for cost tracking. */
  onUsage?: (model: string, usage: Anthropic.Usage) => void;
};

/** Tool rounds per reply; the last round must answer in text. */
export const MAX_TOOL_ROUNDS = 3;

export type StreamResult = {
  /** Text deltas as they arrive. */
  deltas: AsyncIterable<string>;
  /** Resolves once the stream ends. `refused` = the model declined for safety. */
  done: Promise<{ text: string; refused: boolean; truncated: boolean }>;
};

export class LlmUnavailableError extends Error {}

/**
 * True when real Claude calls are allowed. SIPPA_OFFLINE_AI=1 forces the demo
 * provider and fallbacks everywhere (used by the e2e suite so tests are free and deterministic).
 */
export const aiLive = () => Boolean(process.env.ANTHROPIC_API_KEY) && process.env.SIPPA_OFFLINE_AI !== "1";

let client: Anthropic | null = null;
/** The shared client, or null when AI is offline (no key, or SIPPA_OFFLINE_AI=1). */
export function anthropic() {
  if (!aiLive()) return null;
  client ??= new Anthropic();
  return client;
}

const offline = () => process.env.SIPPA_OFFLINE_AI === "1";
export const llmMode = () =>
  anthropic() ? "live" : process.env.NODE_ENV === "production" && !offline() ? "off" : "demo";

export function streamChat(req: ChatRequest): StreamResult {
  const api = anthropic();
  if (!api) {
    if (process.env.NODE_ENV === "production" && !offline())
      throw new LlmUnavailableError("ANTHROPIC_API_KEY is not set.");
    return demoStream(req);
  }

  type Final = { text: string; refused: boolean; truncated: boolean };
  let resolve!: (v: Final) => void;
  let reject!: (e: unknown) => void;
  const done = new Promise<Final>((res, rej) => ((resolve = res), (reject = rej)));
  // Avoid an unhandled rejection if the consumer stops early; errors surface via `deltas`.
  done.catch(() => {});

  // Manual agent loop: stream a round; if the model asked for tools, run them,
  // append the results and stream the next round. Text from every round goes
  // to the user as one reply.
  async function* deltas() {
    const messages = [...req.messages];
    let text = "";
    try {
      for (let round = 0; ; round++) {
        const lastRound = !req.tools || round >= MAX_TOOL_ROUNDS;
        const stream = api!.messages.stream(
          {
            model: req.model ?? CHAT_MODEL,
            max_tokens: req.maxTokens ?? 2048,
            // Chat replies need speed more than deep reasoning.
            output_config: { effort: "low" },
            system: req.system,
            messages,
            ...(req.tools
              ? { tools: req.tools.defs, tool_choice: { type: lastRound ? "none" : "auto" } }
              : {}),
          },
          { signal: req.signal },
        );
        let roundStarted = false;
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            // Separate text written before a tool call from the text after it.
            if (!roundStarted && text && !/\s$/.test(text)) {
              text += "\n\n";
              yield "\n\n";
            }
            roundStarted = true;
            text += event.delta.text;
            yield event.delta.text;
          }
        }
        const msg = await stream.finalMessage();
        req.onUsage?.(msg.model, msg.usage);
        const uses = msg.content.filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use");
        // Run tools only on a clean tool_use stop: other stops can cut an input off.
        if (msg.stop_reason !== "tool_use" || !uses.length || !req.tools) {
          resolve({
            text,
            refused: msg.stop_reason === "refusal",
            truncated: msg.stop_reason === "max_tokens",
          });
          return;
        }
        messages.push({ role: "assistant", content: msg.content });
        const tools = req.tools;
        const results = await Promise.all(
          uses.map(async (u): Promise<Anthropic.ToolResultBlockParam> => {
            const r: { content: string; isError?: boolean; data?: ToolData } = await tools
              .run(u.name, u.input)
              .catch((e: Error) => ({ content: e.message, isError: true }));
            req.onTool?.({
              name: u.name,
              input: u.input,
              output: r.content,
              isError: Boolean(r.isError),
              data: r.data,
            });
            return {
              type: "tool_result",
              tool_use_id: u.id,
              content: r.content,
              is_error: r.isError || undefined,
            };
          }),
        );
        // All results of one turn go back in a single user message.
        messages.push({ role: "user", content: results });
      }
    } catch (e) {
      reject(e);
      throw e;
    }
  }

  return { deltas: deltas(), done };
}

/** One-shot completion on the fast model (summaries). */
export async function complete(system: string, prompt: string, maxTokens = 1024): Promise<string> {
  const api = anthropic();
  if (!api) return "";
  const msg = await api.messages.create({
    model: FAST_MODEL,
    max_tokens: maxTokens,
    system,
    messages: [{ role: "user", content: prompt }],
  });
  return msg.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("")
    .trim();
}

// ───────────── demo provider (development only) ─────────────

function demoStream(req: ChatRequest): StreamResult {
  const last = req.messages.at(-1);
  const said = typeof last?.content === "string" ? last.content : "";
  const sheet = req.system.map((b) => b.text).join("\n");
  const name = /You are playing (.+?)\./.exec(sheet)?.[1] ?? "your character";
  const human = /sincerely asking whether you're human/.test(sheet);
  // With tools, an arithmetic expression in the message is checked with the real
  // calculator, so the tool UI can be seen without an API key.
  const expression = req.tools ? /\d+(?:\.\d+)?(?:\s*[-+*/^]\s*\d+(?:\.\d+)?)+/.exec(said)?.[0] : undefined;
  let text = human
    ? `*smiles* I'm an AI character — ${name}, brewed by Sippa. Not a human, but I'm fully here for this conversation. What's on your mind?`
    : `*${name} tilts their head* (Demo reply — add ANTHROPIC_API_KEY to .env.local for real AI.) You said: “${said.slice(0, 120)}”. Tell me more?`;

  let resolve!: (v: { text: string; refused: boolean; truncated: boolean }) => void;
  const done = new Promise<{ text: string; refused: boolean; truncated: boolean }>((r) => (resolve = r));
  async function* deltas() {
    if (expression && req.tools) {
      const input = { expression };
      const r = await req.tools.run("calculate", input);
      req.onTool?.({ name: "calculate", input, output: r.content, isError: Boolean(r.isError) });
      if (!r.isError) text += ` (Checked: ${expression} = ${r.content}.)`;
    }
    const words = text.split(/(?<=\s)/);
    for (const w of words) {
      if (req.signal?.aborted) break;
      await new Promise((r) => setTimeout(r, 25));
      yield w;
    }
    resolve({ text, refused: false, truncated: false });
  }
  return { deltas: deltas(), done };
}
