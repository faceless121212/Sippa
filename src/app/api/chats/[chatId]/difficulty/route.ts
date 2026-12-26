import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const schema = z.object({
  messageId: z.number().int().positive(),
  level: z.enum(["easy", "hard"]),
});

/** "Too easy" / "Too hard" on a tutor reply. Tapping again on the same reply changes the rating. */
export async function POST(request: Request, { params }: { params: Promise<{ chatId: string }> }) {
  const chatId = (await params).chatId;
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || !z.uuid().safeParse(chatId).success)
    return NextResponse.json({ error: "Invalid" }, { status: 400 });

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Log in" }, { status: 401 });

  // RLS read confirms the reply is in one of this user's chats.
  const { data: msg } = await supabase
    .from("messages")
    .select("id,role,chat_id")
    .eq("id", parsed.data.messageId)
    .eq("chat_id", chatId)
    .maybeSingle();
  if (!msg || msg.role !== "assistant") return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { error } = await createAdminClient()
    .from("difficulty_feedback")
    .upsert(
      { user_id: user.id, chat_id: chatId, message_id: msg.id, level: parsed.data.level },
      { onConflict: "user_id,message_id" },
    );
  if (error) {
    console.error("difficulty:", error);
    return NextResponse.json({ error: "Could not save" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
