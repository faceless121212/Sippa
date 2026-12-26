import "server-only";
import type { CategoryId } from "@/config/categories";
import { seedCharacters, type Character, type Gender } from "@/data/characters";
import { supabaseConfigured } from "./supabase/config";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "./supabase/admin";
import { createClient } from "./supabase/server";
import { createClient as createPlainClient } from "@supabase/supabase-js";
import { isIndexableCharacter } from "./seo";
import { supabaseEnv } from "./supabase/config";
import { subjectTags } from "@/config/subjects";
import generatedPortraits from "@/data/avatar-manifest.json";

const hasPortrait = new Set<string>(generatedPortraits);

/** What cards and lists need. Matches the shape CharacterCard expects. */
export type CharacterSummary = {
  id: string;
  name: string;
  age?: number;
  gender: Gender;
  category: CategoryId;
  famousType?: "historical" | "inspired" | "verified_creator";
  hook: string;
  tags: string[];
  messages: number;
  badges: Badge[];
  avatarUrl: string | null;
};

export type Badge = "hot" | "trending" | "new" | "pick";

/** Thresholds for the computed badges. */
const HOT_MESSAGES = 2_000_000;
const TRENDING_SCORE = 20;

export function computeBadges(curated: string[] | undefined, messages: number, trending: number): Badge[] {
  const out: Badge[] = [];
  if (messages >= HOT_MESSAGES) out.push("hot");
  if (trending >= TRENDING_SCORE) out.push("trending");
  for (const b of curated ?? []) if (b === "new" || b === "pick") out.push(b);
  return out;
}

export type CharacterDetail = CharacterSummary & {
  description: string;
  traits: string[];
  speakingStyle: string;
  firstMessage: string;
  creatorName: string;
  creatorId: string | null;
  visibility: "private" | "unlisted" | "public";
  status: "draft" | "pending" | "approved" | "hidden";
  moderationNote: string | null;
  likeCount: number;
};

export type Sort = "popular" | "trending" | "new";

export type ExploreQuery = {
  category?: CategoryId;
  tag?: string;
  gender?: Gender;
  q?: string;
  sort?: Sort;
  /** Only characters with this curated badge. */
  badge?: "new" | "pick";
  offset?: number;
  limit?: number;
};

export const PAGE_SIZE = 12;

type Row = {
  id: string;
  name: string;
  age: number | null;
  gender: Gender;
  category: CategoryId;
  famous_type: CharacterSummary["famousType"] | null;
  hook: string;
  tags: string[];
  message_count: number;
  trending_score?: number;
  badges?: string[];
  avatar_url?: string | null;
  description?: string;
  personality?: { traits?: string[] };
  speaking_style?: string;
  first_message?: string;
  creator_id?: string | null;
  visibility?: CharacterDetail["visibility"];
  status?: CharacterDetail["status"];
  moderation_note?: string | null;
  like_count?: number;
};

const SUMMARY_COLUMNS =
  "id,name,age,gender,category,famous_type,hook,tags,message_count,trending_score,badges,avatar_url";

function fromRow(r: Row): CharacterSummary {
  return {
    id: r.id,
    name: r.name,
    age: r.age ?? undefined,
    gender: r.gender,
    category: r.category,
    famousType: r.famous_type ?? undefined,
    hook: r.hook,
    tags: r.tags ?? [],
    messages: Number(r.message_count ?? 0),
    badges: computeBadges(r.badges, Number(r.message_count ?? 0), r.trending_score ?? 0),
    avatarUrl: r.avatar_url ?? null,
  };
}

function fromSeed(c: Character): CharacterSummary {
  return {
    id: c.id,
    name: c.name,
    age: c.age,
    gender: c.gender,
    category: c.category,
    famousType: c.famousType,
    hook: c.hook,
    tags: c.tags,
    messages: c.messages,
    badges: computeBadges(c.badges, c.messages, c.trending),
    // No file yet (before `npm run avatars`) → null, so the card shows the initial tile.
    avatarUrl: hasPortrait.has(c.id) ? `/characters/${c.id}.jpg` : null,
  };
}

/** Local fallback used until Supabase is configured. Mirrors the RLS rule for Lover. */
function querySeed(query: ExploreQuery, viewerIsAdult: boolean): CharacterSummary[] {
  const q = query.q?.trim().toLowerCase();
  let list = seedCharacters.filter(
    (c) =>
      (viewerIsAdult || c.category !== "lover") &&
      (!query.category || c.category === query.category) &&
      (!query.tag || c.tags.includes(query.tag)) &&
      (!query.gender || c.gender === query.gender) &&
      (!query.badge || (c.badges ?? []).includes(query.badge)) &&
      (!q || `${c.name} ${c.hook} ${c.tags.join(" ")}`.toLowerCase().includes(q)),
  );
  if (query.sort === "trending") list = [...list].sort((a, b) => b.trending - a.trending);
  else if (query.sort !== "new") list = [...list].sort((a, b) => b.messages - a.messages);
  const offset = query.offset ?? 0;
  return list.slice(offset, offset + (query.limit ?? PAGE_SIZE)).map(fromSeed);
}

/** Teen mode: only official characters, plus the viewer's own. */
export type Audience = { teen: boolean; viewerId: string | null };

export async function listCharacters(
  query: ExploreQuery,
  viewerIsAdult: boolean,
  audience?: Audience,
): Promise<CharacterSummary[]> {
  if (!supabaseConfigured) return querySeed(query, viewerIsAdult);

  const supabase = await createClient();
  const limit = query.limit ?? PAGE_SIZE;
  const offset = query.offset ?? 0;
  let req = supabase
    .from("characters")
    .select(SUMMARY_COLUMNS)
    .eq("status", "approved")
    .eq("visibility", "public")
    // STEM tutors only (see isStemCharacter).
    .eq("category", "famous")
    .overlaps("tags", subjectTags);
  if (audience?.teen)
    req = audience.viewerId
      ? req.or(`creator_id.is.null,creator_id.eq.${audience.viewerId}`)
      : req.is("creator_id", null);
  if (query.category) req = req.eq("category", query.category);
  if (query.tag) req = req.contains("tags", [query.tag]);
  if (query.gender) req = req.eq("gender", query.gender);
  if (query.badge) req = req.contains("badges", [query.badge]);
  if (query.q?.trim()) {
    const term = query.q.trim().replace(/[%_,()]/g, " ");
    req = req.or(`name.ilike.%${term}%,hook.ilike.%${term}%`);
  }
  const order =
    query.sort === "trending" ? "trending_score" : query.sort === "new" ? "created_at" : "message_count";
  const { data, error } = await req.order(order, { ascending: false }).range(offset, offset + limit - 1);
  if (error) throw error;
  return (data as Row[]).map(fromRow);
}

export async function getCharacter(
  id: string,
  viewerIsAdult: boolean,
  audience?: Audience,
): Promise<CharacterDetail | null> {
  if (!/^[a-z0-9-]{2,64}$/.test(id)) return null;

  if (!supabaseConfigured) {
    const c = seedCharacters.find((s) => s.id === id);
    if (!c || (c.category === "lover" && !viewerIsAdult)) return null;
    return {
      ...fromSeed(c),
      description: c.description,
      traits: c.traits,
      speakingStyle: c.speakingStyle,
      firstMessage: c.firstMessage,
      creatorName: "Sippa",
      creatorId: null,
      visibility: "public",
      status: "approved",
      moderationNote: null,
      likeCount: 0,
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("characters")
    .select(
      `${SUMMARY_COLUMNS},description,personality,speaking_style,first_message,creator_id,visibility,status,moderation_note,like_count`,
    )
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const r = data as Row;
  if (audience?.teen && r.creator_id && r.creator_id !== audience.viewerId) return null;
  return {
    ...fromRow(r),
    description: r.description ?? "",
    traits: r.personality?.traits ?? [],
    speakingStyle: r.speaking_style ?? "",
    firstMessage: r.first_message ?? "",
    creatorName: r.creator_id ? "Community creator" : "Sippa",
    creatorId: r.creator_id ?? null,
    visibility: r.visibility ?? "public",
    status: r.status ?? "approved",
    moderationNote: r.moderation_note ?? null,
    likeCount: r.like_count ?? 0,
  };
}

/**
 * Characters whose pages belong in search results (see isIndexableCharacter), for the sitemap.
 * Reads as a signed-out visitor (anon key, no cookies), so RLS hides exactly what a crawler
 * can't see. Falls back to the seed list when Supabase isn't configured.
 */
export async function listIndexableCharacters(): Promise<{ id: string; lastModified?: Date }[]> {
  if (!supabaseConfigured) {
    return seedCharacters
      .filter((c) =>
        isIndexableCharacter({ ...c, visibility: "public", status: "approved", creatorId: null }),
      )
      .map((c) => ({ id: c.id }));
  }
  const { url, anonKey } = supabaseEnv();
  const supabase = createPlainClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase
    .from("characters")
    .select("id,category,tags,visibility,status,creator_id,description,updated_at")
    .eq("status", "approved")
    .eq("visibility", "public")
    .eq("category", "famous")
    .overlaps("tags", subjectTags)
    .order("message_count", { ascending: false })
    .limit(5000);
  if (error) throw error;
  type IndexRow = Pick<
    Row,
    "id" | "category" | "tags" | "visibility" | "status" | "creator_id" | "description"
  > & {
    updated_at?: string | null;
  };
  return (data as IndexRow[])
    .filter((r) =>
      isIndexableCharacter({
        category: r.category,
        tags: r.tags ?? [],
        visibility: r.visibility ?? "public",
        status: r.status ?? "approved",
        creatorId: r.creator_id ?? null,
        description: r.description ?? "",
      }),
    )
    .map((r) => ({ id: r.id, lastModified: r.updated_at ? new Date(r.updated_at) : undefined }));
}

/** Is the character a Lover one? Used to explain why a page is hidden. */
export function isSeedLover(id: string) {
  return seedCharacters.some((c) => c.id === id && c.category === "lover");
}

/**
 * How many chats each character has, across all users (real counts from the chats table,
 * unlike the seeded message_count). Counted with the service role because RLS only lets
 * users see their own chats; only the totals leave the server.
 */
export async function chatCounts(ids: string[]): Promise<Map<string, number>> {
  const counts = new Map<string, number>();
  if (!supabaseConfigured || !ids.length) return counts;
  // One request for the whole list: each character with its chat count embedded.
  const { data } = await createAdminClient()
    .from("characters")
    .select("id,chats(count)")
    .in("id", [...new Set(ids)]);
  for (const r of data ?? [])
    counts.set(r.id, (r.chats as unknown as { count: number }[] | null)?.[0]?.count ?? 0);
  for (const id of ids) if (!counts.has(id)) counts.set(id, 0);
  return counts;
}

/** chatCounts, cached for a minute (the same for every viewer). */
export async function cachedChatCounts(ids: string[]): Promise<Map<string, number>> {
  const key = [...new Set(ids)].sort();
  const entries = await unstable_cache(async () => [...(await chatCounts(key))], ["chat-counts", ...key], {
    revalidate: 60,
  })();
  return new Map(entries);
}

/**
 * The signed-in user's liked characters, newest first — one query with the characters
 * embedded. RLS limits favorites to the user's own and hides characters they may not see.
 */
export async function listFavorites(): Promise<CharacterSummary[]> {
  if (!supabaseConfigured) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("favorites")
    .select(`created_at,characters(${SUMMARY_COLUMNS})`)
    .order("created_at", { ascending: false })
    .limit(100);
  return (data ?? []).flatMap((f) => {
    const c = f.characters as unknown as Row | null;
    return c ? [fromRow(c)] : [];
  });
}
