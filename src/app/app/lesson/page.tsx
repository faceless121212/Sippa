import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { Clock } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { subjectById } from "@/config/subjects";
import { getGuide } from "@/content/guides";
import { characterById } from "@/data/characters";
import { requireAdult } from "@/lib/auth";
import { guideLesson } from "@/lib/tutor/guide-lesson";
import { startLesson } from "./actions";

export const metadata: Metadata = { title: "Start a lesson", robots: { index: false } };

/** Landing for "Practise this with a tutor" on guide pages: shows the lesson, one tap starts it. */
export default async function LessonPage({ searchParams }: { searchParams: Promise<{ guide?: string }> }) {
  const { guide: slug } = await searchParams;
  const g = slug ? getGuide(slug) : undefined;
  const lesson = g ? guideLesson(g) : null;
  if (!g || !lesson) notFound();
  await requireAdult(`/app/lesson?guide=${g.slug}`);
  const tutor = characterById(lesson.tutor_id);
  const subject = subjectById(lesson.subject);

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <p className="text-muted text-sm">
        From the guide{" "}
        <Link href={`/guides/${g.slug}`} className="hover:text-text underline">
          {g.title}
        </Link>
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em]">Practise {lesson.topic}</h1>
      <div className="border-border mt-6 rounded-2xl border p-5">
        <div className="flex items-center gap-3">
          <span className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
            <CharacterAvatar id={lesson.tutor_id} name={tutor?.name ?? ""} sizes="48px" />
          </span>
          <div>
            <p className="font-bold">{tutor?.name}</p>
            <p className="text-muted text-sm">
              {subject?.emoji} {subject?.label} · <Clock className="inline h-3.5 w-3.5" aria-hidden="true" />{" "}
              about 5 minutes
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm">{lesson.objective}</p>
        <ol className="text-muted mt-3 list-decimal space-y-1 pl-5 text-sm">
          {lesson.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <form action={startLesson} className="mt-5">
          <input type="hidden" name="source" value="guide" />
          <input type="hidden" name="slug" value={g.slug} />
          <button type="submit" className={buttonClass({ size: "lg", className: "w-full" })}>
            Start the lesson
          </button>
        </form>
      </div>
    </div>
  );
}
