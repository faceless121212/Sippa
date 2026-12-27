import { NextResponse } from "next/server";
import { subjectsOf } from "@/config/subjects";
import { createRateLimiter } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { findSavedQuiz, QuizMistakeBody, quizMistake } from "@/lib/tutor/mistake-report";
import { recordMistakes } from "@/lib/tutor/mistakes";

/** A few quiz cards per reply at most; this leaves room for a long session, not flooding. */
const limited = createRateLimiter({ limit: 30, windowMs: 10 * 60_000 });

/** A wrong answer on a tutor's quiz card goes into the learner's mistake notebook. */
export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Log in" }, { status: 401 });
  if (!limited(user.id)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const parsed = QuizMistakeBody.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  const body = parsed.data;

  // RLS: the chat must be one of this user's.
  const { data: chat } = await supabase
    .from("chats")
    .select("id,character_id")
    .eq("id", body.chatId)
    .maybeSingle();
  if (!chat) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const admin = createAdminClient();
  const [{ data: rows }, { data: character }, { data: trace }] = await Promise.all([
    supabase
      .from("messages")
      .select("cards")
      .eq("chat_id", chat.id)
      .eq("role", "assistant")
      .not("cards", "is", null)
      .order("id", { ascending: false })
      .limit(20),
    admin.from("characters").select("tags").eq("id", chat.character_id).maybeSingle(),
    admin
      .from("tutor_traces")
      .select("plan")
      .eq("chat_id", chat.id)
      .order("id", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);
  const subject = subjectsOf((character?.tags as string[] | null) ?? [])[0]?.id;
  if (!subject) return NextResponse.json({ ok: true, saved: false });

  const m = quizMistake(body, findSavedQuiz(rows ?? [], body.quiz.question));
  if (!m) return NextResponse.json({ ok: true, saved: false });
  const topic = (trace?.plan as { topic?: string } | null)?.topic || "quiz";
  await recordMistakes(
    user.id,
    [
      {
        subject,
        topic,
        question: m.question,
        wrong: m.wrong,
        correct: m.correct,
        source: "quiz",
        chatId: chat.id,
      },
    ],
    { admin },
  );
  return NextResponse.json({ ok: true, saved: true });
}
