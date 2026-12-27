import type { Metadata } from "next";
import Link from "next/link";
import { MessageText } from "@/components/chat/MessageText";
import { subjects } from "@/config/subjects";
import { requireAdult } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { dueMistakes, openMistakes } from "@/lib/tutor/mistakes";
import { markUnderstood } from "./actions";
import { ReviewQuiz } from "./ReviewQuiz";

export const metadata: Metadata = { title: "Mistake notebook", robots: { index: false } };

const SOURCE: Record<string, string> = {
  checker: "in a chat",
  quiz: "quick check",
  homework: "homework",
  placement: "placement test",
  exam: "exam practice",
};

function when(iso: string) {
  const days = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000);
  return days <= 0 ? "due now" : days === 1 ? "review tomorrow" : `review in ${days} days`;
}

/** Every mistake the learner made, with the right method, brought back as spaced review quizzes. */
export default async function MistakesPage() {
  const viewer = await requireAdult("/app/mistakes");
  const rows = await openMistakes(createAdminClient(), viewer.user.id, 200);
  const due = dueMistakes(rows).length;
  const bySubject = subjects
    .map((s) => ({ subject: s, items: rows.filter((r) => r.subject === s.id) }))
    .filter((g) => g.items.length);

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-6 sm:px-6 md:py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-[-0.02em]">Mistake notebook</h1>
        <p className="text-muted max-w-2xl text-sm">
          Every answer you get wrong in a chat, a quick check or the placement test lands here with the right
          method. Each one comes back as a short quiz: tomorrow, then less often, until you get it right three
          times in a row.
        </p>
      </header>

      <ReviewQuiz due={due} />

      {bySubject.length === 0 ? (
        <div className="border-border text-muted rounded-2xl border border-dashed p-6 text-sm">
          No mistakes yet. Try a{" "}
          <Link href="/app/ask" className="text-text font-semibold underline">
            question with a tutor
          </Link>
          : anything you get wrong will show up here.
        </div>
      ) : (
        bySubject.map(({ subject, items }) => (
          <section key={subject.id} aria-labelledby={`m-${subject.id}`} className="space-y-3">
            <h2 id={`m-${subject.id}`} className="text-xl font-extrabold">
              <span aria-hidden="true">{subject.emoji}</span> {subject.label}{" "}
              <span className="text-muted text-base font-semibold">· {items.length}</span>
            </h2>
            <ul className="space-y-3">
              {items.map((m) => (
                <li key={m.id} className="border-border rounded-2xl border p-4">
                  <p className="text-muted text-xs font-bold tracking-wide uppercase">
                    {m.topic} · {SOURCE[m.source] ?? m.source} · {when(m.due_at)}
                    {m.streak > 0 ? ` · ${m.streak}/3 right` : ""}
                  </p>
                  <div className="mt-2 text-sm font-semibold">
                    <MessageText text={m.question} />
                  </div>
                  <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                    {m.wrong && (
                      <div className="rounded-xl border border-red-600/30 bg-red-600/5 p-3">
                        <p className="text-xs font-bold text-red-600">You said</p>
                        <MessageText text={m.wrong} />
                      </div>
                    )}
                    <div
                      className={`rounded-xl border border-green-600/30 bg-green-600/5 p-3 ${m.wrong ? "" : "sm:col-span-2"}`}
                    >
                      <p className="text-xs font-bold text-green-700">Right</p>
                      <MessageText text={m.correct} />
                    </div>
                  </div>
                  <form action={markUnderstood} className="mt-3">
                    <input type="hidden" name="id" value={m.id} />
                    <button
                      type="submit"
                      className="text-muted hover:text-text text-xs font-semibold underline"
                    >
                      I understand this now
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
