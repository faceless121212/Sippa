import Link from "next/link";
import { Check, Star, X } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { buttonClass } from "@/components/ui/button";
import { signupHref } from "@/lib/signup";
import { appUrl } from "@/lib/paths";
import type { Guide, GuidePick } from "@/content/guides/types";

/** Slim header for editorial pages: the landing header's #anchors don't exist here. */
export function GuideHeader() {
  return (
    <header className="border-border bg-bg/85 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="Sippa home" className="shrink-0">
          <Logo />
        </Link>
        <Link href="/guides" className="hover:text-primary-ink ml-4 text-sm font-semibold">
          Guides
        </Link>
        <Link href="/blog" className="hover:text-primary-ink text-sm font-semibold">
          Blog
        </Link>
        <Link href={appUrl(signupHref())} className={buttonClass({ size: "sm", className: "ml-auto whitespace-nowrap" })}>
          <span className="sm:hidden">Try free</span>
          <span className="hidden sm:inline">Try an AI tutor free</span>
        </Link>
      </div>
    </header>
  );
}

export function Stars({ rating, label = true }: { rating: number; label?: boolean }) {
  const full = Math.round(rating);
  return (
    <span className="inline-flex items-center gap-1" aria-label={`Rated ${rating} out of 5`}>
      <span className="flex" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} className={`size-4 ${i <= full ? "text-amber-500" : "text-border"}`} />
        ))}
      </span>
      {label && <span className="text-sm font-bold">{rating.toFixed(1)}</span>}
    </span>
  );
}

export function VerdictBox({ verdict }: { verdict: NonNullable<Guide["verdict"]> }) {
  return (
    <section aria-labelledby="verdict" className="border-border bg-surface-2 mt-8 rounded-2xl border p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="verdict" className="font-display text-xl font-bold">
          Our verdict
        </h2>
        {verdict.rating !== undefined && <Stars rating={verdict.rating} />}
      </div>
      <p className="mt-3">{verdict.summary}</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-bold">Best for</h3>
          <ul className="mt-2 space-y-1.5 text-sm">
            {verdict.bestFor.map((t) => (
              <li key={t} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold">Skip it if</h3>
          <ul className="mt-2 space-y-1.5 text-sm">
            {verdict.skipIf.map((t) => (
              <li key={t} className="flex gap-2">
                <X className="mt-0.5 size-4 shrink-0 text-rose-600" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <section aria-label="Pros and cons" className="mt-6 grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl border border-emerald-600/30 p-5">
        <h2 className="font-display font-bold text-emerald-700 dark:text-emerald-400">Pros</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {pros.map((p) => (
            <li key={p} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-rose-600/30 p-5">
        <h2 className="font-display font-bold text-rose-700 dark:text-rose-400">Cons</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {cons.map((c) => (
            <li key={c} className="flex gap-2">
              <X className="mt-0.5 size-4 shrink-0 text-rose-600" aria-hidden />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AtAGlance({ rows }: { rows: [string, string][] }) {
  return (
    <section aria-labelledby="glance" className="mt-6">
      <h2 id="glance" className="font-display text-lg font-bold">
        At a glance
      </h2>
      <table className="border-border mt-3 w-full overflow-hidden rounded-xl border text-sm">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-border border-b last:border-0">
              <th scope="row" className="bg-surface-2 w-1/3 p-3 text-left font-semibold">
                {k}
              </th>
              <td className="p-3">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function PicksTable({ picks }: { picks: GuidePick[] }) {
  return (
    <section aria-labelledby="picks" className="mt-8">
      <h2 id="picks" className="font-display text-lg font-bold">
        Our picks at a glance
      </h2>
      <div className="border-border mt-3 overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[560px] text-sm">
          <thead className="bg-surface-2 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Tool</th>
              <th className="p-3">Best for</th>
              <th className="p-3">Price</th>
              <th className="p-3">Rating</th>
            </tr>
          </thead>
          <tbody>
            {picks.map((p, i) => (
              <tr key={p.name} className="border-border border-t align-top">
                <td className="p-3 font-bold">{i + 1}</td>
                <td className="p-3 font-semibold">
                  {p.url ? (
                    <a
                      href={p.url}
                      className="hover:text-primary-ink underline underline-offset-2"
                      {...(p.url.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                    >
                      {p.name}
                    </a>
                  ) : (
                    p.name
                  )}
                  {p.ours && <span className="bg-surface-2 ml-2 rounded px-1.5 py-0.5 text-xs">Our app</span>}
                </td>
                <td className="p-3">{p.bestFor}</td>
                <td className="p-3">{p.price}</td>
                <td className="p-3">{p.rating !== undefined ? <Stars rating={p.rating} /> : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** End-of-guide CTA. Concept guides get "Practise this with a tutor", which opens a 5-minute lesson on the topic. */
export function TutorCta({
  lesson,
}: {
  lesson?: { slug: string; topic: string; tutorName?: string } | null;
}) {
  if (lesson)
    return (
      <aside className="bg-primary/10 border-primary/30 mt-10 rounded-2xl border p-6">
        <h2 className="font-display text-xl font-bold">Practise {lesson.topic} with a tutor</h2>
        <p className="mt-2 text-sm">
          A 5-minute lesson{lesson.tutorName ? ` with an AI portrayal of ${lesson.tutorName}` : ""}: one
          worked example together, then a problem you solve yourself, with hints if you get stuck.
          Calculations are checked with real tools. Free to start.
        </p>
        <a href={appUrl(`/app/lesson?guide=${lesson.slug}`)} className={buttonClass({ className: "mt-4" })}>
          Practise this with a tutor
        </a>
      </aside>
    );
  return (
    <aside className="bg-primary/10 border-primary/30 mt-10 rounded-2xl border p-6">
      <h2 className="font-display text-xl font-bold">Learn it from the people who discovered it</h2>
      <p className="mt-2 text-sm">
        Sippa is an AI tutor where you learn maths, physics, chemistry and computer science from AI portrayals
        of Euler, Newton, Curie, Turing and more. They ask questions instead of handing you answers, check
        calculations with real tools and remember what you find hard. Free to start.
      </p>
      <Link href={appUrl(signupHref())} className={buttonClass({ className: "mt-4" })}>
        Start learning free
      </Link>
    </aside>
  );
}
