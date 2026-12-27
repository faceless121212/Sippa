import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin";
import { DEDUPE_DAYS, dedupeMistakes, type MistakeInput, type MistakeRow } from "./mistakes-core";

export type { MistakeInput, MistakeRow, MistakeSource } from "./mistakes-core";
export { dueMistakes, dueMistakesNote, reviewMistake, RESOLVE_STREAK } from "./mistakes-core";

export const MISTAKE_COLUMNS =
  "id,created_at,subject,topic,question,wrong,correct,source,chat_id,stability,due_at,reviews,streak,resolved_at";

/**
 * Saves mistakes to the learner's notebook. Cleans and clamps each one, and skips any whose
 * question is already open in the notebook (unresolved, last 30 days). Never throws: a
 * mistake that fails to save must not break a chat reply, quiz or placement test.
 */
export async function recordMistakes(
  userId: string,
  items: MistakeInput[],
  opts?: { admin?: SupabaseClient },
): Promise<void> {
  try {
    if (!items.length) return;
    const admin = opts?.admin ?? createAdminClient();
    const since = new Date(Date.now() - DEDUPE_DAYS * 86_400_000).toISOString();
    const { data: open, error: readErr } = await admin
      .from("mistakes")
      .select("question")
      .eq("user_id", userId)
      .is("resolved_at", null)
      .gte("created_at", since)
      .limit(500);
    if (readErr) throw readErr;
    const fresh = dedupeMistakes(
      items,
      (open ?? []).map((r: { question: string }) => r.question),
    );
    if (!fresh.length) return;
    const { error } = await admin.from("mistakes").insert(
      fresh.map((m) => ({
        user_id: userId,
        subject: m.subject,
        topic: m.topic,
        question: m.question,
        wrong: m.wrong ?? null,
        correct: m.correct,
        source: m.source,
        chat_id: m.chatId ?? null,
      })),
    );
    if (error) throw error;
  } catch (e) {
    console.error("mistakes:", e instanceof Error ? e.message : e);
  }
}

/** Unresolved mistakes for a learner, soonest due first. */
export async function openMistakes(
  admin: SupabaseClient,
  userId: string,
  limit = 200,
): Promise<MistakeRow[]> {
  const { data, error } = await admin
    .from("mistakes")
    .select(MISTAKE_COLUMNS)
    .eq("user_id", userId)
    .is("resolved_at", null)
    .order("due_at", { ascending: true })
    .limit(limit);
  if (error) {
    console.error("mistakes read:", error.message);
    return [];
  }
  return (data ?? []) as MistakeRow[];
}

/** How many open mistakes are due now (0 if the table isn't there yet). */
export async function dueMistakeCount(admin: SupabaseClient, userId: string): Promise<number> {
  const { count, error } = await admin
    .from("mistakes")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .is("resolved_at", null)
    .lte("due_at", new Date().toISOString());
  return error ? 0 : (count ?? 0);
}
