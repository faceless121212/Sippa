import { ChevronRight, Clock, Flame, MessageCircle, Sparkles, TrendingUp } from "@/components/icons";
import type { Metadata } from "next";
import Link from "next/link";
import { subjects } from "@/config/subjects";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { CharacterCard } from "@/components/CharacterCard";
import { CheckInCard } from "@/components/engage/CheckInCard";
import { TodayLesson } from "@/components/engage/TodayLesson";
import { WhatsNew } from "@/components/engage/WhatsNew";
import { MistakesDue } from "@/components/engage/MistakesDue";
import { dueMistakeCount } from "@/lib/tutor/mistakes";
import { todayStep } from "@/lib/tutor/path-planner";
import { LiveOnSippa, TrustStrip } from "@/components/engage/SocialProof";
import { MomentCard } from "@/components/engage/MomentCard";
import { getFeed } from "@/lib/moments";
import { getSocialProof } from "@/lib/social-proof";
import { createAdminClient } from "@/lib/supabase/admin";
import { HouseAd } from "@/components/billing/HouseAd";
import { BrandIcon } from "@/components/BrandIcon";
import { buttonClass } from "@/components/ui/button";
import { getViewer, audienceOf, viewerIsAdult } from "@/lib/auth";
import { cachedChatCounts, listCharacters, type CharacterSummary, type ExploreQuery } from "@/lib/characters";
import { exploreHref } from "@/lib/explore-params";
import { isPaid, showUsageStats } from "@/config/site";
import { cn, formatCount } from "@/lib/utils";

export const metadata: Metadata = { title: "Home" };

type Collection = { title: string; subtitle: string; query: ExploreQuery; adultsOnly?: boolean };

const COLLECTIONS: Collection[] = [
  { title: "⭐ Staff picks", subtitle: "Our favourite tutors this week.", query: { badge: "pick" } },
  ...subjects.map((s) => ({
    title: `${s.emoji} ${s.label}`,
    subtitle: s.blurb,
    query: { tag: s.tag },
  })),
  { title: "✨ Just added", subtitle: "New minds on Sippa.", query: { badge: "new" } },
];

export default async function HomePage() {
  const viewer = await getViewer();
  const adult = viewerIsAdult(viewer);
  const audience = audienceOf(viewer);

  // Everything on Home loads in one parallel round.
  const admin = createAdminClient();
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const [hot, trending, rows, checkins, moments, proof, step, mistakesDue] = await Promise.all([
    listCharacters({ sort: "popular", limit: 3 }, adult, audience).then(withChatCounts),
    listCharacters({ sort: showUsageStats ? "trending" : "new", limit: 3 }, adult, audience).then(
      withChatCounts,
    ),
    Promise.all(
      COLLECTIONS.filter((c) => adult || !c.adultsOnly).map((c) =>
        listCharacters({ ...c.query, limit: 8 }, adult, audience).then((items) => ({ ...c, items })),
      ),
    ),
    viewer
      ? admin
          .from("checkins")
          .select("day,streak")
          .eq("user_id", viewer.user.id)
          .in("day", [today, yesterday])
      : Promise.resolve({ data: null }),
    getFeed(viewer ? { userId: viewer.user.id, adult } : null, 4),
    getSocialProof(adult),
    // Today's Daily 5. Never generates here: Home must not wait on the path planner.
    viewer && adult
      ? todayStep(viewer.user.id, { generate: false, admin }).catch(() => null)
      : Promise.resolve(null),
    viewer && adult ? dueMistakeCount(admin, viewer.user.id) : Promise.resolve(0),
  ]);
  const collections = rows as (Collection & { items: CharacterSummary[] })[];
  const todayRow = checkins.data?.find((r) => r.day === today);
  const streak = todayRow?.streak ?? checkins.data?.find((r) => r.day === yesterday)?.streak ?? 0;
  const name = viewer?.profile?.display_name;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6 md:py-8">
      {/* banner */}
      <section className="relative overflow-hidden rounded-2xl bg-black p-6 pt-16 text-white ring-1 ring-white/10 sm:p-8">
        {viewer?.profile && (
          <Link
            href="/app/plus"
            aria-label={`${viewer.profile.beans} credits — get more`}
            className="absolute top-3 right-3 z-20 flex items-center gap-2 rounded-xl bg-black/60 py-1.5 pr-3 pl-1.5 text-sm text-white ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-black/75"
          >
            <BrandIcon name="flowers" size={26} />
            <strong className="text-base">{viewer.profile.beans}</strong>
            <span className="text-white/80">credits</span>
          </Link>
        )}
        <div className="relative z-10 max-w-md">
          <p className="text-primary text-xs font-bold tracking-[0.08em] uppercase">
            {name ? `Welcome back, ${name}` : "Welcome to Sippa"}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
            What are we learning today?
          </h1>
          <p className="mt-2 text-sm text-white/70">Pick a subject. Learn it from the people who built it.</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Subjects">
            {subjects.map((s) => (
              <li key={s.id}>
                <Link
                  href={exploreHref({ tag: s.tag })}
                  className={buttonClass({ variant: s.id === "math" ? "primary" : "secondary", size: "sm" })}
                >
                  <span aria-hidden="true">{s.emoji}</span> {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="absolute top-0 right-0 hidden h-full w-1/2 sm:flex">
          {hot.slice(0, 3).map((c, i) => (
            <div
              key={c.id}
              className={cn(
                "h-full flex-1 overflow-hidden opacity-80",
                i === 0 && "[mask-image:linear-gradient(to_right,transparent,black_60%)]",
              )}
            >
              <CharacterAvatar id={c.id} name={c.name} src={c.avatarUrl} sizes="200px" />
            </div>
          ))}
        </div>
      </section>

      {viewer && adult && <WhatsNew placed={Boolean(viewer.profile?.placed_at)} />}

      {viewer && adult && <TodayLesson step={step} streak={streak} />}

      {viewer && adult && <MistakesDue count={mistakesDue} />}

      {viewer && <CheckInCard streak={streak} claimedToday={Boolean(todayRow)} />}

      {/* rankings */}
      <section aria-labelledby="rankings-title">
        <h2 id="rankings-title" className="sr-only">
          Tutor rankings
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Ranking
            title={showUsageStats ? "Hot" : "Staff picks"}
            icon={
              showUsageStats ? (
                <Flame className="text-lover-ink h-4 w-4" />
              ) : (
                <Sparkles className="text-lover-ink h-4 w-4" />
              )
            }
            items={hot}
            href={exploreHref({ sort: "popular" })}
          />
          <Ranking
            title={showUsageStats ? "Trending" : "Just added"}
            icon={
              showUsageStats ? (
                <TrendingUp className="text-friend-ink h-4 w-4" />
              ) : (
                <Clock className="text-friend-ink h-4 w-4" />
              )
            }
            items={trending}
            href={exploreHref({ sort: showUsageStats ? "trending" : "new" })}
          />
        </div>
      </section>

      <LiveOnSippa proof={proof} />

      {!isPaid(viewer?.profile?.plan) && <HouseAd />}

      {moments.length > 0 && (
        <section aria-labelledby="moments-title">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 id="moments-title" className="text-xl font-extrabold tracking-[-0.02em]">
                Moments
              </h2>
              <p className="text-muted text-sm">What your characters are up to.</p>
            </div>
            <Link
              href="/app/moments"
              className="text-muted hover:text-text flex items-center text-sm font-semibold"
            >
              See all <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {moments.map((m) => (
              <MomentCard key={m.id} moment={m} signedIn={Boolean(viewer)} />
            ))}
          </div>
        </section>
      )}

      {/* collections */}
      {collections.map((c) =>
        c.items.length ? (
          <section key={c.title} aria-labelledby={`col-${c.title}`}>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 id={`col-${c.title}`} className="text-xl font-extrabold tracking-[-0.02em]">
                  {c.title}
                </h2>
                <p className="text-muted text-sm">{c.subtitle}</p>
              </div>
              <Link
                href={exploreHref(c.query)}
                className="text-muted hover:text-text flex items-center text-sm font-semibold"
              >
                View all <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="no-scrollbar -mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 sm:mx-0 sm:px-0">
              {c.items.map((ch) => (
                <li key={ch.id} className="w-40 shrink-0 snap-start sm:w-48">
                  <Link href={`/app/c/${ch.id}`} className="block rounded-xl">
                    <CharacterCard character={ch} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null,
      )}
      <TrustStrip />
    </div>
  );
}

type RankedCharacter = CharacterSummary & { chats: number };

/** Adds each character's real chat count (chained onto its list query, so no extra wait). */
async function withChatCounts(items: CharacterSummary[]): Promise<RankedCharacter[]> {
  const counts = await cachedChatCounts(items.map((c) => c.id));
  return items.map((c) => ({ ...c, chats: counts.get(c.id) ?? 0 }));
}

function Ranking({
  title,
  icon,
  items,
  href,
}: {
  title: string;
  icon: React.ReactNode;
  items: RankedCharacter[];
  href: string;
}) {
  return (
    <div className="border-border bg-surface rounded-xl border p-4">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-1.5 font-extrabold">
          {icon}
          {title}
        </h3>
        <Link href={href} className="text-muted hover:text-text text-xs font-semibold">
          View all
        </Link>
      </div>
      <ol className="mt-3 space-y-1">
        {items.map((c, i) => (
          <li key={c.id}>
            <Link
              href={`/app/c/${c.id}`}
              className="hover:bg-surface-2 flex items-center gap-3 rounded-lg p-2"
            >
              <span
                className={cn("w-4 text-center text-sm font-extrabold", i === 0 ? "text-text" : "text-muted")}
              >
                {i + 1}
              </span>
              <span className="h-11 w-11 shrink-0 overflow-hidden rounded-lg">
                <CharacterAvatar id={c.id} name={c.name} src={c.avatarUrl} sizes="44px" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold">{c.name}</span>
                <span className="text-muted block truncate text-xs">{c.hook}</span>
              </span>
              <span
                className="text-muted flex shrink-0 items-center gap-1 text-xs font-semibold"
                title={`${c.chats} ${c.chats === 1 ? "chat" : "chats"} with ${c.name}`}
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {formatCount(c.chats)}
                <span className="sr-only"> {c.chats === 1 ? "chat" : "chats"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
