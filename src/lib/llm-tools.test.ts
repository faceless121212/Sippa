import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * The manual tool loop in streamChat (separate file: it mocks the SDK), against a fake Anthropic client: each
 * scripted "round" is one streamed response (text deltas, then a final message).
 */
type Round = { text?: string; tools?: { id: string; name: string; input: unknown }[]; stop: string };
const rounds: Round[] = [];
const requests: { messages: unknown[]; tool_choice?: { type: string } }[] = [];

vi.mock("@anthropic-ai/sdk", () => ({
  default: class {
    messages = {
      stream: (body: { messages: unknown[]; tool_choice?: { type: string } }) => {
        requests.push(structuredClone(body));
        const r = rounds.shift()!;
        const content = [
          ...(r.text ? [{ type: "text", text: r.text }] : []),
          ...(r.tools ?? []).map((t) => ({ type: "tool_use", ...t })),
        ];
        return {
          async *[Symbol.asyncIterator]() {
            for (const w of (r.text ?? "").split(/(?<= )/))
              yield { type: "content_block_delta", delta: { type: "text_delta", text: w } };
          },
          finalMessage: async () => ({ content, stop_reason: r.stop }),
        };
      },
    };
  },
}));

const { streamChat, MAX_TOOL_ROUNDS } = await import("./llm");
const { tutorToolkit } = await import("./tutor/tools");

async function drain(res: ReturnType<typeof streamChat>) {
  let text = "";
  for await (const d of res.deltas) text += d;
  return { streamed: text, final: await res.done };
}

const base = {
  system: [{ type: "text" as const, text: "sys" }],
  messages: [{ role: "user" as const, content: "hi" }],
};

beforeEach(() => {
  vi.stubEnv("ANTHROPIC_API_KEY", "test");
  vi.stubEnv("SIPPA_OFFLINE_AI", "");
  rounds.length = 0;
  requests.length = 0;
});
afterEach(() => vi.unstubAllEnvs());

describe("streamChat tool loop", () => {
  it("streams a plain reply in one round without tools", async () => {
    rounds.push({ text: "Hello there", stop: "end_turn" });
    const { streamed, final } = await drain(streamChat(base));
    expect(streamed).toBe("Hello there");
    expect(final).toEqual({ text: "Hello there", refused: false, truncated: false });
    expect(requests).toHaveLength(1);
    expect(requests[0]).not.toHaveProperty("tools");
  });

  it("runs requested tools, sends results back, and joins the text of both rounds", async () => {
    rounds.push({
      text: "Let me check.",
      tools: [
        { id: "t1", name: "calculate", input: { expression: "12*7" } },
        { id: "t2", name: "lookup_constant", input: { name: "g" } },
      ],
      stop: "tool_use",
    });
    rounds.push({ text: "It's 84.", stop: "end_turn" });
    const events: { name: string; output: string }[] = [];
    const { streamed, final } = await drain(
      streamChat({ ...base, tools: tutorToolkit, onTool: (e) => events.push(e) }),
    );
    expect(streamed).toBe("Let me check.\n\nIt's 84.");
    expect(final.text).toBe(streamed);
    expect(events.map((e) => e.name)).toEqual(["calculate", "lookup_constant"]);
    expect(events[0].output).toBe("84");

    // Second request: assistant turn with the tool calls, then ONE user turn with both results.
    const second = requests[1].messages as {
      role: string;
      content: { type: string; tool_use_id?: string; content?: string }[];
    }[];
    expect(second.at(-2)?.role).toBe("assistant");
    const results = second.at(-1)!;
    expect(results.role).toBe("user");
    expect(results.content.map((c) => [c.type, c.tool_use_id])).toEqual([
      ["tool_result", "t1"],
      ["tool_result", "t2"],
    ]);
    expect(results.content[0].content).toBe("84");
  });

  it("forces a text answer after the round limit", async () => {
    for (let i = 0; i < MAX_TOOL_ROUNDS; i++)
      rounds.push({
        tools: [{ id: `t${i}`, name: "calculate", input: { expression: "1+1" } }],
        stop: "tool_use",
      });
    rounds.push({ text: "Two.", stop: "end_turn" });
    const { final } = await drain(streamChat({ ...base, tools: tutorToolkit }));
    expect(final.text).toBe("Two.");
    expect(requests.map((r) => r.tool_choice?.type)).toEqual([
      ...Array(MAX_TOOL_ROUNDS).fill("auto"),
      "none",
    ]);
  });

  it("does not run tools when the turn stopped for another reason", async () => {
    rounds.push({
      text: "cut",
      tools: [{ id: "t1", name: "calculate", input: { expression: "1+" } }],
      stop: "max_tokens",
    });
    const run = vi.fn(tutorToolkit.run);
    const { final } = await drain(streamChat({ ...base, tools: { ...tutorToolkit, run } }));
    expect(run).not.toHaveBeenCalled();
    expect(final.truncated).toBe(true);
  });

  it("returns tool errors to the model instead of failing the reply", async () => {
    rounds.push({
      tools: [{ id: "t1", name: "calculate", input: { expression: "import({})" } }],
      stop: "tool_use",
    });
    rounds.push({ text: "Sorry.", stop: "end_turn" });
    await drain(streamChat({ ...base, tools: tutorToolkit }));
    const results = (requests[1].messages.at(-1) as { content: { is_error?: boolean }[] }).content;
    expect(results[0].is_error).toBe(true);
  });

  it("reports refusals", async () => {
    rounds.push({ text: "", stop: "refusal" });
    expect((await drain(streamChat(base))).final.refused).toBe(true);
  });
});
