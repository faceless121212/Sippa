import { isStemCharacter } from "@/config/subjects";
import type { TutorCard } from "@/components/chat/TutorCards";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { type MemoryRow } from "@/app/app/chats/actions";
import { ChatView, type ChatMessage } from "@/components/chat/ChatView";
import type { CategoryId } from "@/config/categories";
import { pricing } from "@/config/site";
import { requireAdult } from "@/lib/auth";
import { remainingToday } from "@/lib/chat/service";
import { countryFromHeaders, helplinesFor } from "@/lib/safety/crisis";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Chat" };

export default async function ChatPage({ params }: { params: Promise<{ chatId: string }> }) {
  const { chatId } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(chatId)) notFound();

  // Everything starts at once (2 rounds): the sign-in check runs alongside the chat's reads,
  // which RLS already limits to the viewer's own rows. The bond is embedded in the chat query
  // (bonds RLS returns only the viewer's own row), so it needs no extra round.
  const viewerP = requireAdult(`/app/chats/${chatId}`);
  const supabase = await createClient();
  const [, { data: chat }, { data: rows }, remaining] = await Promise.all([
    viewerP,
    supabase
      .from("chats")
      // Bond and memories ride along; RLS returns only the viewer's own rows of each.
      .select(
        "id,summary,character_id,characters(id,name,hook,avatar_url,category,tags,bonds(xp),memories(id,text,source,kind,created_at))",
      )
      .eq("id", chatId)
      .maybeSingle(),
    supabase
      .from("messages")
      // "*" rather than a column list: works whether or not migration 0019 (messages.cards) has run.
      .select("*")
      .eq("chat_id", chatId)
      .order("id", { ascending: false })
      .limit(200),
    viewerP.then((v) => remainingToday(v.user.id, v.profile!.plan)),
  ]);
  const row = chat?.characters as unknown as {
    id: string;
    name: string;
    hook: string;
    avatar_url: string | null;
    category: CategoryId;
    tags: string[] | null;
    bonds: { xp: number }[] | null;
    memories: (MemoryRow & { created_at: string })[] | null;
  } | null;
  const memories = [...(row?.memories ?? [])]
    .sort((a, b) => a.created_at.localeCompare(b.created_at))
    .map(({ created_at: _, ...m }) => m);
  const character = row
    ? { id: row.id, name: row.name, hook: row.hook, avatarUrl: row.avatar_url, category: row.category }
    : null;
  if (!chat || !character) notFound();

  const messages: ChatMessage[] = (rows ?? [])
    .reverse()
    .filter((r) => !(r.flagged && r.flag_reason === "minor_sexual"))
    .map((r) => ({
      id: r.id,
      role: r.role,
      content: r.content,
      rating: r.rating,
      cards: Array.isArray(r.cards) && r.cards.length ? (r.cards as TutorCard[]) : undefined,
    }));

  return (
    <ChatView
      key={chatId}
      chatId={chatId}
      character={character}
      tutor={isStemCharacter({ category: row!.category, tags: row!.tags ?? [] })}
      bondXp={row?.bonds?.[0]?.xp ?? 0}
      initialMessages={messages}
      initialMemories={memories}
      summary={chat.summary}
      remaining={remaining}
      freeLimit={pricing.freeMessagesPerDay}
      helplines={helplinesFor(countryFromHeaders(await headers())).lines}
    />
  );
}
