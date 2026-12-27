import type { Metadata } from "next";
import Link from "next/link";
import { requireAdult } from "@/lib/auth";
import { EXAMS, examById, SCALE_LABEL } from "@/lib/exam/exams";
import { dailyLimit, listAttempts, papersToday } from "@/lib/exam/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { cn, timeAgo } from "@/lib/utils";
import { startExam } from "./actions";
import { StartButton } from "./StartButton";

export const metadata: Metadata = { title: "Practice papers", robots: { index: false } };
/** Starting a paper waits for the model to write it. */
export const maxDuration = 60;

const ERRORS: Record<string, string> = {
  limit: "You've used today's practice papers. Come back tomorrow.",
  busy: "Too many papers started in a short time. Wait a few minutes.",
  failed: "Couldn't write a paper just now. Please try again.",
};

export default async function ExamListPage({
  searchParams,
}: {
  searchParams: Promise<{ e?: string; error?: string }>;
}) {
  const viewer = await requireAdult("/app/exam");
  const { e: selected, error } = await searchParams;
  const admin = createAdminClient();
  const [attempts, used] = await Promise.all([
    listAttempts(viewer.user.id),
    papersToday(admin, viewer.user.id),
  ]);
  const left = Math.max(0, dailyLimit(viewer.profile?.plan) - used);

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-6 sm:px-6 md:py-8">
      <header>
        <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Practice papers</h1>
        <p className="text-muted mt-2 max-w-2xl">
          A short timed paper in exam style, written for your level and marked straight away against a mark
          scheme. You get a predicted grade, your weak topics, and a worked method for every question.
        </p>
        <p className="text-muted mt-2 text-sm">
          {left} of {dailyLimit(viewer.profile?.plan)} papers left today.
        </p>
      </header>

      {error && ERRORS[error] && (
        <p role="alert" className="border-border bg-surface rounded-xl border p-4 text-sm font-semibold">
          {ERRORS[error]}
        </p>
      )}

      <ul className="grid gap-4 sm:grid-cols-2">
        {EXAMS.map((e) => {
          const isSelected = e.id === selected;
          return (
            <li
              key={e.id}
              id={e.id}
              className={cn(
                "bg-surface flex flex-col rounded-2xl border p-5",
                isSelected ? "border-primary ring-primary/40 ring-2" : "border-border",
              )}
            >
              <p className="text-muted text-xs font-bold tracking-[0.08em] uppercase">{e.board}</p>
              <h2 className="mt-1 text-xl font-extrabold">{e.label}</h2>
              <p className="text-muted mt-1 text-sm">
                {e.questions} questions · {e.minutes} minutes · {SCALE_LABEL[e.scale]}
              </p>
              <p className="text-muted mt-2 flex-1 text-sm">{e.topics.join(" · ")}</p>
              <form action={startExam} className="mt-4 flex flex-wrap items-center gap-3">
                <input type="hidden" name="exam" value={e.id} />
                {left > 0 ? (
                  <StartButton primary={isSelected || !selected} />
                ) : (
                  <span className="text-muted text-sm font-semibold">No papers left today</span>
                )}
                <Link
                  href={`/formula-sheets/${e.sheetSlug}`}
                  className="text-muted text-sm font-semibold underline-offset-2 hover:underline"
                >
                  Formula sheet
                </Link>
              </form>
            </li>
          );
        })}
      </ul>

      {attempts.length > 0 && (
        <section aria-labelledby="past-papers">
          <h2 id="past-papers" className="text-xl font-extrabold">
            Your papers
          </h2>
          <ul className="border-border mt-3 divide-y rounded-2xl border">
            {attempts.map((a) => (
              <li key={a.id}>
                <Link
                  href={`/app/exam/${a.id}`}
                  className="hover:bg-surface flex items-center justify-between gap-3 px-4 py-3"
                >
                  <span>
                    <span className="font-semibold">{examById(a.exam)?.label ?? a.exam}</span>
                    <span className="text-muted ml-2 text-sm">{timeAgo(a.created_at)} ago</span>
                  </span>
                  {a.submitted_at ? (
                    <span className="text-sm">
                      <span className="text-muted">{Math.round(a.score ?? 0)}% · </span>
                      <strong>Grade {a.grade}</strong>
                    </span>
                  ) : (
                    <span className="text-primary-ink text-sm font-bold">Continue</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-muted mt-2 text-xs">Predicted grades are rough estimates from a short paper.</p>
        </section>
      )}
    </div>
  );
}
