import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { composeWeeklyEmail } from "@/lib/email/weekly-progress";
import { createAdminClient } from "@/lib/supabase/admin";
import { loadLearner } from "@/lib/tutor/learner";
import type { TopicRow } from "@/lib/tutor/learner-model";
import { todayStep } from "@/lib/tutor/path-planner";

export const maxDuration = 300;
const MAX_USERS = 500;

/**
 * Weekly progress (Vercel Cron, Mondays). For every learner active in the last 30 days it
 * composes the weekly email against last week's snapshot, then saves a new snapshot.
 *
 * Sending is not wired up: the app has no email provider yet. Until one is added, this
 * only takes snapshots (so the first real email already has a week to compare against) and
 * returns what it would have sent. Protected by CRON_SECRET, which Vercel Cron sends as a
 * bearer token.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "CRON_SECRET is not set." }, { status: 503 });
  if (req.headers.get("authorization") !== `Bearer ${secret}`)
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const admin = createAdminClient();
  const since = new Date(Date.now() - 30 * 86_400_000).toISOString();
  const { data: active } = await admin
    .from("learner_topics")
    .select("user_id")
    .gte("last_practiced", since)
    .limit(10_000);
  const userIds = [...new Set((active ?? []).map((r) => r.user_id as string))].slice(0, MAX_USERS);

  let composed = 0;
  for (const userId of userIds) {
    try {
      const [current, { data: snap }, { data: profile }, step] = await Promise.all([
        loadLearner(admin, userId, 80),
        admin
          .from("learner_snapshots")
          .select("topics")
          .eq("user_id", userId)
          .order("taken_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
        admin.from("profiles").select("display_name").eq("id", userId).maybeSingle(),
        todayStep(userId, { admin, generate: false }),
      ]);
      composeWeeklyEmail({
        name: profile?.display_name ?? null,
        previous: (snap?.topics as TopicRow[] | undefined) ?? null,
        current,
        next: step?.day ?? null,
        appUrl: siteConfig.url,
      });
      composed++;
      await admin.from("learner_snapshots").insert({ user_id: userId, topics: current });
    } catch (e) {
      console.error("weekly progress:", userId, e);
    }
  }
  return NextResponse.json({
    users: userIds.length,
    composed,
    sent: 0,
    note: "No email provider configured.",
  });
}
