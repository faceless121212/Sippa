import Link from "next/link";
import { subjectById } from "@/config/subjects";
import { getGuide } from "@/content/guides";
import { guideSubject, POPULAR_GUIDES } from "@/lib/guides/related";

/** Free study guides on the landing page: links Google can follow straight into the guides. */
export function PopularGuides() {
  const guides = POPULAR_GUIDES.map(getGuide).filter((g) => g !== undefined);
  return (
    <section
      id="guides"
      aria-labelledby="guides-title"
      className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-24"
    >
      <div className="flex items-end justify-between gap-4">
        <h2
          id="guides-title"
          className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-[44px] sm:leading-[1.05]"
        >
          Free study guides
        </h2>
        <Link href="/guides" className="text-primary-ink shrink-0 font-bold hover:underline">
          All guides
        </Link>
      </div>
      <p className="text-muted mt-3 max-w-2xl">
        Step-by-step explanations with worked examples, written for students. No sign-up needed.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => {
          const subject = subjectById(guideSubject(g.slug) ?? "");
          return (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="border-border hover:border-primary bg-surface block h-full rounded-2xl border p-4 transition-colors"
              >
                {subject && (
                  <span className="text-primary-ink text-xs font-bold tracking-wide uppercase">
                    {subject.emoji} {subject.label}
                  </span>
                )}
                <span className="mt-1 block font-bold">{g.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-sm font-semibold">
        Revising for an exam?{" "}
        <Link href="/formula-sheets" className="text-primary-ink hover:underline">
          Get the free formula sheets (PDF) →
        </Link>
      </p>
    </section>
  );
}
