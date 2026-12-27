import { Search, Sparkles, Star } from "@/components/icons";
import { showUsageStats } from "@/config/site";
import type { Metadata } from "next";
import Link from "next/link";
import { CharacterGrid } from "@/components/app/CharacterGrid";
import { subjectByTag, subjects } from "@/config/subjects";
import { tutorsBySubject } from "@/data/landing";
import { getViewer, audienceOf, viewerIsAdult } from "@/lib/auth";
import { listCharacters, PAGE_SIZE } from "@/lib/characters";
import { exploreHref, parseExploreParams, type ExploreParams } from "@/lib/explore-params";
import { isIndexableExplore, socialMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const ALL_COPY = {
  title: "AI tutors for Math, Physics, Chemistry and CS",
  description:
    "Learn STEM from AI portrayals of history's great scientists — Newton, Curie, Euler, Turing and more. Step-by-step help that remembers you.",
};

/** Search copy per subject: "Physics Tutor Online: Learn with an AI Tutor", naming three tutors. */
function subjectCopy(tag: string | undefined) {
  const subject = tag ? subjectByTag(tag) : undefined;
  if (!subject) return ALL_COPY;
  const names = tutorsBySubject(subject.id)
    .map((c) => c.name)
    .slice(0, 3)
    .join(", ");
  return {
    // "Physics tutor online" type queries carry far more buyer intent than "learn X with AI"
    // (see docs/seo-guides-plan.md), so the title leads with them.
    title: `${subject.label} Tutor Online: Learn with an AI Tutor`,
    description: `${subject.blurb} Study ${subject.topics.slice(0, 3).join(", ").toLowerCase()} and more with ${names} — step by step, at your pace.`,
  };
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const params = parseExploreParams(await searchParams);
  const copy = subjectCopy(params.tag);
  // Filtered, searched and sorted variants point at their clean list and stay out of the index.
  const canonical = exploreHref({ tag: params.tag && subjectByTag(params.tag) ? params.tag : undefined });
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical },
    robots:
      isIndexableExplore(params) && !params.category && (!params.tag || subjectByTag(params.tag))
        ? { index: true, follow: true }
        : { index: false, follow: true },
    ...socialMeta(`${copy.title} · Sippa`, copy.description, canonical),
  };
}

const SORTS = showUsageStats
  ? ([
      { id: "popular", label: "Popular" },
      { id: "trending", label: "Trending" },
      { id: "new", label: "New" },
    ] as const)
  : ([
      { id: "popular", label: "Featured" },
      { id: "new", label: "New" },
    ] as const);

export default async function ExplorePage({ searchParams }: { searchParams: SearchParams }) {
  const params = parseExploreParams(await searchParams);
  const viewer = await getViewer();
  const adult = viewerIsAdult(viewer);
  const audience = audienceOf(viewer);

  const items = await listCharacters({ ...params, offset: 0, limit: PAGE_SIZE }, adult, audience);
  const activeSubject = params.tag ? subjectByTag(params.tag) : undefined;
  const query = exploreHref(params).split("?")[1] ?? "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 md:py-8">
      <h1 className="text-3xl font-extrabold tracking-[-0.03em]">Explore</h1>

      {/* search */}
      <form action="/app/explore" role="search" className="relative mt-5">
        {params.category && <input type="hidden" name="category" value={params.category} />}
        <label htmlFor="explore-q" className="sr-only">
          Search tutors
        </label>
        <Search
          className="text-muted pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
          aria-hidden="true"
        />
        <input
          id="explore-q"
          name="q"
          type="search"
          defaultValue={params.q}
          maxLength={60}
          placeholder="Search scientists or subjects…"
          className="border-border bg-surface focus:border-text h-11 w-full rounded-lg border pr-4 pl-10 text-sm focus:outline-none"
        />
      </form>

      {/* subjects */}
      <nav aria-label="Subjects" className="no-scrollbar -mx-4 mt-5 overflow-x-auto px-4">
        <ul className="flex gap-2">
          <FilterLink
            href={exploreHref(params, { category: undefined, tag: undefined, badge: undefined })}
            active={!params.tag && !params.badge}
          >
            All
          </FilterLink>
          {subjects.map((s) => (
            <FilterLink
              key={s.id}
              href={exploreHref(params, { category: undefined, tag: s.tag })}
              active={params.tag === s.tag}
            >
              <span aria-hidden="true">{s.emoji}</span>
              {s.label}
            </FilterLink>
          ))}
          <FilterLink
            href={exploreHref(params, { badge: params.badge === "pick" ? undefined : "pick" })}
            active={params.badge === "pick"}
          >
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            Staff picks
          </FilterLink>
          <FilterLink
            href={exploreHref(params, { badge: params.badge === "new" ? undefined : "new" })}
            active={params.badge === "new"}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            New
          </FilterLink>
        </ul>
      </nav>
      {activeSubject && (
        <p className="mt-3 text-sm font-semibold">
          {activeSubject.blurb} <span className="text-muted">{activeSubject.topics.join(" · ")}</span>
        </p>
      )}

      <div className="mt-4 flex justify-end">
        <Segmented
          label="Sort"
          options={SORTS}
          current={params.sort}
          build={(id) => exploreHref(params, { sort: id as ExploreParams["sort"] })}
        />
      </div>

      <div className="mt-6">
        {items.length ? (
          <CharacterGrid
            key={query}
            initial={items}
            initialNextOffset={items.length === PAGE_SIZE ? PAGE_SIZE : null}
            query={query}
          />
        ) : (
          <p className="text-muted py-10 text-center font-semibold">
            No tutors match that yet.{" "}
            <Link href={exploreHref({})} className="text-text underline underline-offset-2">
              See all tutors
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className="shrink-0">
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-sm font-semibold transition-colors",
          active ? "border-text bg-text text-bg" : "border-border hover:bg-surface",
        )}
      >
        {children}
      </Link>
    </li>
  );
}

function Segmented<T extends string | undefined>({
  label,
  options,
  current,
  build,
}: {
  label: string;
  options: readonly { id: T; label: string }[];
  current: T | undefined;
  build: (id: T) => string;
}) {
  return (
    <nav aria-label={label}>
      <ul className="bg-surface-2 flex rounded-lg p-0.5">
        {options.map((o) => {
          const active = o.id === current;
          return (
            <li key={o.label}>
              <Link
                href={build(o.id)}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "block rounded-md px-2.5 py-1 text-xs font-semibold transition-colors",
                  active ? "bg-bg text-text shadow-sm" : "text-muted hover:text-text",
                )}
              >
                {o.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
