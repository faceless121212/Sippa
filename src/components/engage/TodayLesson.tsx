import { CharacterAvatar } from "@/components/CharacterAvatar";
import { Clock, Flame } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { subjectById } from "@/config/subjects";
import { characterById } from "@/data/characters";
import type { TodayStep } from "@/lib/tutor/path-planner";
import { PATH_DAYS } from "@/lib/tutor/path-core";
import { planMyWeek, startLesson } from "@/app/app/lesson/actions";

/** Home card for the Daily 5: today's step of the learner's 7-day path, the week at a glance and the streak. */
export function TodayLesson({ step, streak }: { step: TodayStep | null; streak: number }) {
  if (!step)
    return (
      <section aria-labelledby="today-lesson" className="border-border rounded-2xl border p-5 sm:p-6">
        <h2 id="today-lesson" className="text-xl font-extrabold tracking-[-0.02em]">
          Your Daily 5
        </h2>
        <p className="text-muted mt-1 text-sm">
          A 5-minute lesson a day, planned from what you find hard and what&apos;s due for review.
        </p>
        <form action={planMyWeek} className="mt-4">
          <button type="submit" className={buttonClass({})}>
            Plan my week
          </button>
        </form>
      </section>
    );

  const { day, index, plan } = step;
  const tutor = characterById(day.tutor_id);
  const subject = subjectById(day.subject);
  return (
    <section aria-labelledby="today-lesson" className="border-border rounded-2xl border p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-primary-ink text-xs font-bold tracking-[0.08em] uppercase">
          Today&apos;s lesson · day {index + 1} of {PATH_DAYS}
          {day.review ? " · review" : ""}
        </p>
        {streak > 0 && (
          <p className="text-muted flex items-center gap-1 text-sm font-semibold">
            <Flame className="text-lover-ink h-4 w-4" aria-hidden="true" /> {streak}-day streak
          </p>
        )}
      </div>
      <div className="mt-3 flex items-start gap-4">
        <span className="h-14 w-14 shrink-0 overflow-hidden rounded-full">
          <CharacterAvatar id={day.tutor_id} name={tutor?.name ?? ""} sizes="56px" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="today-lesson" className="text-xl font-extrabold tracking-[-0.02em] first-letter:uppercase">
            {day.topic}
          </h2>
          <p className="text-muted text-sm">
            {subject?.emoji} {subject?.label} with {tutor?.name} ·{" "}
            <Clock className="inline h-3.5 w-3.5" aria-hidden="true" /> 5 min
          </p>
          <p className="mt-2 text-sm">{day.objective}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <form action={startLesson}>
          <input type="hidden" name="source" value="today" />
          <button type="submit" className={buttonClass({})}>
            Start
          </button>
        </form>
        <ol className="text-muted flex flex-wrap gap-1.5 text-xs" aria-label="This week">
          {plan.days.map((d, i) => (
            <li
              key={i}
              title={d.topic}
              className={
                i === index
                  ? "bg-text text-bg rounded-md px-2 py-1 font-bold"
                  : "border-border rounded-md border px-2 py-1"
              }
            >
              {i < index ? "✓ " : ""}
              {d.topic.length > 18 ? `${d.topic.slice(0, 17)}…` : d.topic}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
