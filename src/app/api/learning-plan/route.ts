import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { generatePlan, todayStep } from "@/lib/tutor/path-planner";

/** Writing a path is one model call; give it room. */
export const maxDuration = 60;

async function signedIn() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: NextResponse.json({ error: "Please log in." }, { status: 401 }) };
  const admin = createAdminClient();
  const { data: p } = await admin.from("profiles").select("is_adult,banned_at").eq("id", user.id).single();
  if (!p?.is_adult || p.banned_at)
    return { error: NextResponse.json({ error: "Not available." }, { status: 403 }) };
  return { user, admin };
}

/** The learner's 7-day path and today's step (generated on first use). */
export async function GET() {
  const s = await signedIn();
  if ("error" in s) return s.error;
  const step = await todayStep(s.user.id, { admin: s.admin });
  return NextResponse.json(step, { headers: { "Cache-Control": "no-store" } });
}

/** Regenerates the path now (e.g. after the learner changes their goal). */
export async function POST() {
  const s = await signedIn();
  if ("error" in s) return s.error;
  const plan = await generatePlan(s.user.id, s.admin);
  return NextResponse.json(
    { plan, index: 0, day: plan.days[0] },
    { headers: { "Cache-Control": "no-store" } },
  );
}
