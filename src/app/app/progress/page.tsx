import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { subjects } from "@/config/subjects";
import { requireAdult } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { band, type MasteryBand, type TopicRow } from "@/lib/tutor/learner-model";
import { loadLearner } from "@/lib/tutor/learner";
import { cn } from "@/lib/utils";
import { resetProgress } from "./actions";

export const metadata: Metadata = { title: "Progress" };

const BAND: Record<MasteryBand, { label: string; bar: string }> = {
  weak: { label: "Needs practice", bar: "bg-red-500" },
  learning: { label: "Getting there", bar: "bg-amber-500" },
  strong: { label: "Strong", bar: "bg-emerald-500" },
};

function ago(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  return days <= 0 ? "today" : days === 1 ? "yesterday" : `${days} days ago`;
}

export default async function ProgressPage() {
  const viewer = await requireAdult("/app/progress");
  const rows = await loadLearner(createAdminClient(), viewer.user.id, 200);
  const bySubject = subjects
    .map((s) => ({
      subject: s,
      topics: rows.filter((r) => r.subject === s.id).sort((a, b) => a.mastery - b.mastery),
    }))
    .filter((g) => g.topics.length);

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-6 sm:px-6 md:py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-[-0.02em]">Your progress</h1>
        <p className="text-muted max-w-2xl text-sm">
          After each tutoring chat, Sippa notes which topics you practised and how it went. Every tutor reads
          these notes, so they revisit what you found hard and skip what you already know.
        </p>
      </header>

      {bySubject.length === 0 ? (
        <section className="border-border bg-surface rounded-2xl border p-6 text-center">
          <p className="font-bold">Nothing here yet.</p>
          <p className="text-muted mt-1 text-sm">
            Work through a problem with a tutor and your topics will show up here.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {subjects.map((s) => (
              <Link
                key={s.id}
                href={`/app/explore?tag=${encodeURIComponent(s.tag)}`}
                className={buttonClass({ variant: "secondary", size: "sm" })}
              >
                {s.emoji} {s.label}
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <>
          <section aria-label="Summary" className="grid grid-cols-3 gap-3">
            {(["weak", "learning", "strong"] as const).map((b) => (
              <div key={b} className="border-border bg-surface rounded-xl border p-4">
                <p className="text-2xl font-extrabold">{rows.filter((r) => band(r.mastery) === b).length}</p>
                <p className="text-muted text-xs font-semibold">{BAND[b].label}</p>
              </div>
            ))}
          </section>

          {bySubject.map(({ subject, topics }) => (
            <section key={subject.id} aria-labelledby={`s-${subject.id}`} className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h2 id={`s-${subject.id}`} className="text-xl font-extrabold tracking-[-0.02em]">
                  {subject.emoji} {subject.label}
                </h2>
                <Link
                  href={`/app/explore?tag=${encodeURIComponent(subject.tag)}`}
                  className="text-muted hover:text-text text-sm font-semibold"
                >
                  Practise →
                </Link>
              </div>
              <ul className="space-y-2">
                {topics.map((t) => (
                  <TopicItem key={t.topic} t={t} />
                ))}
              </ul>
            </section>
          ))}

          <form action={resetProgress} className="border-border border-t pt-6">
            <button
              type="submit"
              className="text-muted hover:text-text text-sm underline-offset-4 hover:underline"
            >
              Reset my progress
            </button>
          </form>
        </>
      )}
    </div>
  );
}

function TopicItem({ t }: { t: TopicRow }) {
  const b = band(t.mastery);
  return (
    <li className="border-border bg-surface rounded-xl border p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-bold capitalize">{t.topic}</p>
        <p className="text-muted text-xs">
          {BAND[b].label} · practised {ago(t.last_practiced)}
        </p>
      </div>
      <div
        className="bg-surface-2 mt-2 h-2 overflow-hidden rounded-full"
        role="meter"
        aria-label={`${t.topic} mastery`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={t.mastery}
      >
        <div
          className={cn("h-full rounded-full", BAND[b].bar)}
          style={{ width: `${Math.max(4, t.mastery)}%` }}
        />
      </div>
      {t.mistakes.length > 0 && (
        <ul className="text-muted mt-2 space-y-0.5 text-sm">
          {t.mistakes.map((m) => (
            <li key={m}>• {m}</li>
          ))}
        </ul>
      )}
    </li>
  );
}
