import Link from "next/link";
import { MessageText } from "@/components/chat/MessageText";
import { buttonClass } from "@/components/ui/button";
import { SCALE_LABEL, type ExamConfig } from "@/lib/exam/exams";
import type { ExamResult } from "@/lib/exam/mark";
import type { Paper } from "@/lib/exam/paper";
import { cn } from "@/lib/utils";
import { PractiseButton } from "./PractiseButton";

/** Marked paper: predicted grade, per-topic bars, then every question with the worked method. */
export function ExamResults({ exam, paper, result }: { exam: ExamConfig; paper: Paper; result: ExamResult }) {
  const stems = new Map(paper.questions.map((q) => [q.id, q.stem]));
  const weakest = [...result.byTopic].sort((a, b) => a.pct - b.pct)[0];
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-6 sm:px-6 md:py-8">
      <header className="bg-surface border-border rounded-2xl border p-6 text-center sm:p-8">
        <p className="text-muted text-xs font-bold tracking-[0.08em] uppercase">
          {exam.label} practice paper
        </p>
        <p className="text-muted mt-4 text-sm">Predicted {SCALE_LABEL[exam.scale].replace(/ \(.*\)/, "")}</p>
        <p className="font-display mt-1 text-7xl font-extrabold tracking-[-0.04em]">{result.grade}</p>
        <p className="mt-2 text-lg font-semibold">
          {result.marks} / {result.max} marks · {result.pct}%
        </p>
        <p className="text-muted mx-auto mt-3 max-w-md text-xs">
          The predicted grade is an estimate: real grade boundaries change every year, and{" "}
          {paper.questions.length} questions is a small sample.
          {result.late ? " Submitted after the time limit." : ""}
          {result.writtenMarker === "keywords"
            ? " Written answers were marked against key words in the mark scheme."
            : ""}
        </p>
      </header>

      <section aria-labelledby="by-topic">
        <h2 id="by-topic" className="text-xl font-extrabold">
          By topic
        </h2>
        <ul className="mt-3 space-y-3">
          {result.byTopic.map((t) => (
            <li key={t.topic}>
              <div className="flex justify-between text-sm">
                <span className="font-semibold">{t.topic}</span>
                <span className="text-muted">
                  {t.marks}/{t.max}
                </span>
              </div>
              <div
                className="bg-surface-2 mt-1 h-2.5 overflow-hidden rounded-full"
                role="meter"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={t.pct}
                aria-label={`${t.topic}: ${t.pct}%`}
              >
                <div
                  className={cn(
                    "h-full rounded-full",
                    t.pct >= 70 ? "bg-primary" : t.pct >= 40 ? "bg-amber-400" : "bg-red-400",
                  )}
                  style={{ width: `${Math.max(3, t.pct)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        {weakest && weakest.pct < 100 && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <PractiseButton
              tutorId={exam.tutor.id}
              tutorName={exam.tutor.name}
              topic={weakest.topic}
              message={`I just took a ${exam.label} practice paper and lost marks on ${weakest.topic.toLowerCase()}. Can you help me practise it, starting with what I got wrong?`}
            />
            <span className="text-muted text-sm">Wrong answers were added to your mistake notebook.</span>
          </div>
        )}
      </section>

      <section aria-labelledby="questions">
        <h2 id="questions" className="text-xl font-extrabold">
          Your answers
        </h2>
        <ol className="mt-3 space-y-4">
          {result.items.map((i, n) => {
            const full = i.awarded === i.max;
            return (
              <li key={i.id} className="border-border rounded-2xl border p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-muted text-xs font-bold tracking-[0.08em] uppercase">
                    Q{n + 1} · {i.topic}
                  </p>
                  <p
                    className={cn(
                      "text-sm font-bold",
                      full ? "text-primary-ink" : i.awarded ? "text-amber-500" : "text-red-500",
                    )}
                  >
                    {i.awarded}/{i.max} {full ? "✓" : ""}
                  </p>
                </div>
                <div className="mt-2">
                  <MessageText text={stems.get(i.id) ?? ""} dim={false} />
                </div>
                <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  <div className="bg-surface rounded-lg p-3">
                    <dt className="text-muted text-xs font-bold uppercase">Your answer</dt>
                    <dd className="mt-1">
                      <MessageText text={i.yours} dim={false} />
                    </dd>
                  </div>
                  <div className="bg-surface rounded-lg p-3">
                    <dt className="text-muted text-xs font-bold uppercase">
                      {i.kind === "written" ? "Mark scheme" : "Correct answer"}
                    </dt>
                    <dd className="mt-1">
                      <MessageText text={i.correct} dim={false} />
                    </dd>
                  </div>
                </dl>
                {i.feedback && <p className="text-muted mt-2 text-sm">{i.feedback}</p>}
                {!full && (
                  <details className="mt-3 text-sm" open>
                    <summary className="cursor-pointer font-semibold">Worked method</summary>
                    <div className="mt-2 leading-relaxed">
                      <MessageText text={i.method} dim={false} />
                    </div>
                  </details>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href={`/app/exam?e=${exam.id}`} className={buttonClass({})}>
          Take another paper
        </Link>
        <Link href={`/formula-sheets/${exam.sheetSlug}`} className={buttonClass({ variant: "secondary" })}>
          Review the formula sheet
        </Link>
      </div>
    </div>
  );
}
