import { NextResponse } from "next/server";
import { savePlacement } from "@/lib/placement/server";
import { runStep, StepInput } from "@/lib/placement/session";
import { createRateLimiter } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

/** 8 questions per test; this allows several retakes, not scraping the bank. */
const limited = createRateLimiter({ limit: 60, windowMs: 10 * 60_000 });

/**
 * Placement test step. Body: { subject, goal?, exam?, answers: [{ id, choice }] }.
 * Returns the next question (without its answer) or, when the test ends, the result,
 * which is saved to the learner model and profile.
 */
export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  if (!limited(user.id))
    return NextResponse.json({ error: "Too many requests. Try again soon." }, { status: 429 });

  const parsed = StepInput.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const admin = createAdminClient();
  const { data: p } = await admin.from("profiles").select("is_adult,banned_at").eq("id", user.id).single();
  if (!p?.is_adult || p.banned_at) return NextResponse.json({ error: "Not available." }, { status: 403 });

  const step = runStep(parsed.data);
  if ("error" in step) return NextResponse.json({ error: step.error }, { status: 400 });
  if (step.done) {
    try {
      await savePlacement(user.id, parsed.data, step.result);
    } catch (e) {
      console.error("placement:", e);
      return NextResponse.json({ ...step, saved: false });
    }
  }
  return NextResponse.json({ ...step, saved: step.done ? true : undefined });
}
