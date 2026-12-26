import { beforeEach, describe, expect, it, vi } from "vitest";
import { createFakeSupabase } from "@/test/fake-supabase";

const tables: Record<string, Record<string, unknown>[]> = {};
const fake = createFakeSupabase(tables, 0);
const after = vi.fn();
const create = vi.fn();

vi.mock("@/lib/supabase/admin", () => ({ createAdminClient: () => fake.client }));
vi.mock("next/server", () => ({ after: (fn: () => unknown) => after(fn) }));
vi.mock("@/lib/llm", () => ({ aiLive: () => true, FAST_MODEL: "test-model" }));
vi.mock("@anthropic-ai/sdk", () => ({
  default: class {
    messages = { create };
  },
}));

const { addCharacterReactions, getFeed } = await import("./moments");

const char = (id: string, category: string, tags: string[], extra: Record<string, unknown> = {}) => ({
  id,
  name: id,
  category,
  tags,
  status: "approved",
  visibility: "public",
  creator_id: null,
  age: 30,
  hook: "h",
  description: "",
  personality: { traits: [] },
  speaking_style: "",
  backstory: "",
  first_message: "Hi",
  example_dialogues: [],
  avatar_url: null,
  message_count: 1,
  ...extra,
});

beforeEach(() => {
  for (const k of Object.keys(tables)) delete tables[k];
  Object.assign(tables, {
    characters: [
      char("newton", "famous", ["Physics", "Mathematics"]),
      char("curie", "famous", ["Chemistry", "Physics"]),
      char("euler", "famous", ["Mathematics"]),
      // Retired since the STEM pivot: never react, never shown.
      char("mara", "lover", ["Sweet"]),
      char("theo", "lover", ["Slow Burn"]),
      char("mine", "famous", ["Physics"], { creator_id: "u1", visibility: "private" }),
    ],
    moment_reactions: [],
  });
  create.mockReset().mockResolvedValue({
    content: [{ type: "text", text: "Bravo, my friend — well said!" }],
    stop_reason: "end_turn",
  });
  after.mockReset();
});

const react = (author: string, category: string) =>
  addCharacterReactions(fake.client as never, [
    { id: `m-${author}`, text: "A calm morning.", author: { id: author, name: author, category } },
  ]);

describe("characters reacting to moments", () => {
  it("adds 1–3 likes and one reply from other characters", async () => {
    await react("newton", "famous");
    const rows = tables.moment_reactions;
    const likes = rows.filter((r) => r.kind === "like");
    expect(likes.length).toBeGreaterThanOrEqual(1);
    expect(likes.length).toBeLessThanOrEqual(3);
    expect(rows.filter((r) => r.kind === "reply")).toEqual([
      expect.objectContaining({ text: "Bravo, my friend — well said!" }),
    ]);
    expect(rows.every((r) => r.character_id !== "newton")).toBe(true);
  });

  it("never lets users' private characters react", async () => {
    for (let i = 0; i < 20; i++) await react("newton", "famous");
    expect(tables.moment_reactions.some((r) => r.character_id === "mine")).toBe(false);
  });

  it("only STEM tutors react — never retired pre-pivot characters", async () => {
    for (let i = 0; i < 10; i++) await react("euler", "famous");
    expect(tables.moment_reactions.length).toBeGreaterThan(0);
    expect(tables.moment_reactions.every((r) => ["newton", "curie"].includes(r.character_id as string))).toBe(
      true,
    );
  });

  it("each character likes and replies to a moment at most once", async () => {
    for (let i = 0; i < 5; i++) await react("euler", "famous");
    const curie = tables.moment_reactions.filter((r) => r.character_id === "curie");
    expect(curie.filter((r) => r.kind === "like").length).toBeLessThanOrEqual(1);
    expect(curie.filter((r) => r.kind === "reply").length).toBeLessThanOrEqual(1);
  });

  it("skips the reply when the model refuses", async () => {
    create.mockResolvedValue({ content: [{ type: "text", text: "I can't" }], stop_reason: "refusal" });
    await react("newton", "famous");
    expect(tables.moment_reactions.some((r) => r.kind === "reply")).toBe(false);
  });
});

describe("feed display", () => {
  const embedded = (id: string, kind: string, c: ReturnType<typeof char>, text: string | null = null) => ({
    id,
    kind,
    text,
    created_at: "2026-09-28T10:00:00Z",
    characters: c,
  });

  beforeEach(() => {
    const [newton, curie, , , theo, mine] = tables.characters as ReturnType<typeof char>[];
    tables.chats = [];
    tables.moments = [
      {
        id: "m1",
        character_id: "euler",
        text: "Colour-coded my notes again.",
        created_at: new Date().toISOString(),
        like_count: 0,
        moment_reactions: [
          embedded("r1", "like", newton),
          embedded("r2", "like", mine), // private: must never show
          embedded("r3", "reply", curie, "How very orderly of you."),
          embedded("r4", "like", theo), // retired Lover character: never shown
        ],
      },
    ];
  });

  it("shows character likes and replies separately from the real like count", async () => {
    const [m] = await getFeed({ userId: "u1", adult: false }, 5);
    expect(m.likeCount).toBe(0);
    expect(m.reactions.likedBy.map((c) => c.id)).toEqual(["newton"]);
    expect(m.reactions.replies).toEqual([
      expect.objectContaining({
        text: "How very orderly of you.",
        character: expect.objectContaining({ id: "curie" }),
      }),
    ]);
  });

  it("retired Lover characters' old reactions stay hidden from adults too", async () => {
    const [m] = await getFeed({ userId: "u1", adult: true }, 5);
    expect(m.reactions.likedBy.map((c) => c.id)).toEqual(["newton"]);
  });

  it("moments that already have reactions don't get more", async () => {
    await getFeed({ userId: "u1", adult: false }, 5);
    // Run whatever was queued for after the response (e.g. new moments), then check.
    for (const [fn] of after.mock.calls) await (fn as () => Promise<unknown>)();
    // (Brand-new moments written in the background may get reactions; m1 already has some.)
    expect(tables.moment_reactions.filter((r) => r.moment_id === "m1")).toHaveLength(0);
  });
});

describe("writing learning moments", () => {
  beforeEach(() => {
    tables.chats = [];
    tables.moments = [];
  });

  it("an empty feed gets fresh, labelled learning moments from STEM tutors", async () => {
    create.mockResolvedValue({
      content: [
        { type: "text", text: '{"text": "Why does ice float? It is less dense than water.", "answer": "x"}' },
      ],
      stop_reason: "end_turn",
    });
    const feed = await getFeed(null, 10);
    expect(feed.length).toBeGreaterThan(0);
    for (const m of feed) {
      expect(m.text).toMatch(/^#(fact|puzzle|onthisday|experiment|life)\n/);
      expect(["newton", "curie", "euler"]).toContain(m.character.id);
    }
    const system = create.mock.calls[0][0].system as { text: string }[];
    const brief = system.at(-1)!.text;
    expect(brief).toContain("learning moment");
    expect(brief).not.toMatch(/flirt|romance|lover/i);
  });

  it("drops posts that aren't valid JSON or are refused", async () => {
    create.mockResolvedValue({
      content: [{ type: "text", text: "Just a thought." }],
      stop_reason: "end_turn",
    });
    expect(await getFeed(null, 10)).toEqual([]);
    create.mockResolvedValue({
      content: [{ type: "text", text: '{"text":"Hi there friends"}' }],
      stop_reason: "refusal",
    });
    expect(await getFeed(null, 10)).toEqual([]);
  });

  it("tutor replies never see a puzzle's answer", async () => {
    await addCharacterReactions(fake.client as never, [
      {
        id: "m-p",
        text: "#puzzle\nWhat is $7 \\times 8$?\n||56||",
        author: { id: "euler", name: "euler", category: "famous" },
      },
    ]);
    const sent = JSON.stringify(create.mock.calls.at(-1)![0].messages);
    expect(sent).toContain("Daily puzzle");
    expect(sent).not.toContain("56");
  });
});
