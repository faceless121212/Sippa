import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { requireAdult } from "@/lib/auth";
import { composeWeeklyEmail } from "@/lib/email/weekly-progress";
import { createAdminClient } from "@/lib/supabase/admin";
import { loadLearner } from "@/lib/tutor/learner";
import type { TopicRow } from "@/lib/tutor/learner-model";
import { todayStep } from "@/lib/tutor/path-planner";

export const metadata: Metadata = { title: "Your weekly report", robots: { index: false } };

/** Preview of the weekly progress email for the signed-in learner. */
export default async function WeeklyReportPage() {
  const viewer = await requireAdult("/app/progress/weekly");
  const admin = createAdminClient();
  const [current, { data: snap }, step] = await Promise.all([
    loadLearner(admin, viewer.user.id, 80),
    admin
      .from("learner_snapshots")
      .select("topics,taken_at")
      .eq("user_id", viewer.user.id)
      .order("taken_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    todayStep(viewer.user.id, { admin, generate: false }).catch(() => null),
  ]);
  const email = composeWeeklyEmail({
    name: viewer.profile?.display_name ?? null,
    previous: (snap?.topics as TopicRow[] | undefined) ?? null,
    current,
    next: step?.day ?? null,
    appUrl: siteConfig.url,
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 md:py-8">
      <p className="text-muted text-sm">
        <Link href="/app/progress" className="hover:text-text">
          Progress
        </Link>{" "}
        / Weekly report
      </p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.03em]">Your weekly report</h1>
      <p className="text-muted mt-1 text-sm">
        {snap
          ? `Compared with ${new Date(snap.taken_at).toLocaleDateString("en-GB")}.`
          : "Your first report: changes show from next week."}
      </p>
      <div className="border-border mt-6 rounded-2xl border bg-white p-5">
        <p className="mb-3 border-b pb-3 text-sm font-bold text-black">{email.subject}</p>
        {/* Our own template; every learner-derived value is escaped in composeWeeklyEmail. */}
        <div dangerouslySetInnerHTML={{ __html: email.html }} />
      </div>
    </div>
  );
}
