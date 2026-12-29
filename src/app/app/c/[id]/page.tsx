import { Bot, Heart, MessageCircle } from "@/components/icons";
import { signupHref } from "@/lib/signup";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OwnerPanel } from "@/components/app/OwnerPanel";
import { BondMeter } from "@/components/engage/BondMeter";
import { bondLevel, SCENES } from "@/config/engagement";
import { ReportButton } from "@/components/app/ReportButton";
import portraitCredits from "@/data/portrait-credits.json";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { buttonClass } from "@/components/ui/button";
import { categories, categoryStyles } from "@/config/categories";
import { isStemCharacter, subjectsOf } from "@/config/subjects";
import { getViewer, audienceOf, viewerIsAdult } from "@/lib/auth";
import { getCharacter, isSeedLover, listCharacters } from "@/lib/characters";
import { exploreHref } from "@/lib/explore-params";
import { supabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { showUsageStats, siteConfig } from "@/config/site";
import { CharacterGrid } from "@/components/app/CharacterGrid";
import { personJsonLd, TutorBio } from "@/components/app/TutorBio";
import { tutorBio } from "@/data/tutor-bios";
import { characterTitle, isIndexableCharacter, jsonLd, metaDescription, socialMeta } from "@/lib/seo";
import { cn, formatCount } from "@/lib/utils";
import { newChat, startChat, startScene } from "../../chats/actions";
import { TryAsking } from "@/components/TryAsking";
import { tutorStarters } from "@/lib/tutor/starters";
import { tutorGuides } from "@/lib/guides/related";
import { toggleFavorite } from "./actions";

/** Who made a tutor's real portrait (written by `npm run portraits`). */
type PortraitCredit = { artist: string; license: string; source: string };

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const metaViewer = await getViewer();
  const c = await getCharacter(id, viewerIsAdult(metaViewer), audienceOf(metaViewer));
  if (!c) return { title: "Character", robots: { index: false } };
  const title = characterTitle(c.name, c.category, subjectsOf(c.tags)[0]?.label);
  const description = metaDescription(c.hook, c.description);
  const path = `/app/c/${c.id}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: isIndexableCharacter(c) ? { index: true, follow: true } : { index: false, follow: true },
    ...socialMeta(`${title} · ${siteConfig.name}`, description, path, c.avatarUrl ?? undefined),
    // Lover pages are 18+: label them so SafeSearch filters these pages, not the whole site.
    ...(c.category === "lover" ? { other: { rating: "adult" } } : {}),
  };
}

export default async function CharacterPage({ params }: Props) {
  const { id } = await params;
  const viewer = await getViewer();
  const adult = viewerIsAdult(viewer);
  const audience = audienceOf(viewer);
  // The character, your like and your bond load together.
  const signedIn = Boolean(viewer && supabaseConfigured);
  const supabase = signedIn ? await createClient() : null;
  const characterLoad = getCharacter(id, adult, audience);
  // "More like this" needs the character's category; it loads while the like and bond do.
  const relatedLoad = characterLoad.then((c) =>
    c
      ? listCharacters(
          {
            ...(subjectsOf(c.tags)[0] ? { tag: subjectsOf(c.tags)[0].tag } : { category: c.category }),
            limit: 7,
          },
          adult,
          audience,
        ).catch(() => [])
      : [],
  );
  const [character, fav, bond, related] = await Promise.all([
    characterLoad,
    supabase
      ? supabase
          .from("favorites")
          .select("character_id")
          .eq("user_id", viewer!.user.id)
          .eq("character_id", id)
          .maybeSingle()
      : Promise.resolve({ data: null }),
    supabase
      ? supabase
          .from("bonds")
          .select("xp")
          .eq("user_id", viewer!.user.id)
          .eq("character_id", id)
          .maybeSingle()
      : Promise.resolve({ data: null }),
    relatedLoad,
  ]);

  if (!character) {
    if (!adult && isSeedLover(id)) return <AdultGate id={id} signedIn={Boolean(viewer)} />;
    notFound();
  }
  // Since the STEM pivot only tutors are public; pre-pivot characters stay reachable for their creator.
  if (!isStemCharacter(character) && character.creatorId !== viewer?.user.id) notFound();

  const favorited = Boolean(fav.data);
  const bondXp = (bond.data as { xp: number } | null)?.xp ?? 0;
  const level = bondLevel(bondXp, character.category).level;
  const scenes = SCENES[character.category];
  const category = categories.find((c) => c.id === character.category)!;
  const subject = subjectsOf(character.tags)[0];
  // Where the subject label and "More …" link point: the tutor's main subject, or its category.
  const credit = (portraitCredits as Record<string, PortraitCredit | undefined>)[character.id];
  const shelf = subject
    ? { label: subject.label, emoji: subject.emoji, href: exploreHref({ tag: subject.tag }) }
    : { label: category.label, emoji: category.emoji, href: exploreHref({ category: character.category }) };
  const style = categoryStyles[character.category];
  const more = related.filter((c) => c.id !== character.id).slice(0, 6);
  // Only the built-in tutors have bios; user-made characters never match a seed id.
  const bio = character.creatorId ? undefined : tutorBio(character.id);
  // Study guides for built-in tutors, skipping the ones the bio already links.
  const bioGuides = bio?.guides ?? [];
  const guideLinks = character.creatorId
    ? []
    : tutorGuides(
        character.name,
        subjectsOf(character.tags).map((s) => s.id),
        6 + bioGuides.length,
      )
        .filter((g) => !bioGuides.includes(g.slug))
        .slice(0, 6);
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: siteConfig.name, path: "/" },
      { name: "Explore", path: exploreHref({}) },
      { name: shelf.label, path: shelf.href },
      { name: character.name, path: `/app/c/${character.id}` },
    ].map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: `${siteConfig.url}${b.path}`,
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 md:py-10">
      <div className="grid gap-8 md:grid-cols-[minmax(0,380px)_1fr]">
        <div className="bg-surface-2 relative aspect-[3/4] overflow-hidden rounded-2xl">
          <CharacterAvatar
            src={character.avatarUrl}
            id={character.id}
            name={character.name}
            priority
            sizes="(min-width: 768px) 380px, 100vw"
          />
          {credit && (
            <a
              href={credit.source}
              target="_blank"
              rel="noopener"
              className="absolute right-2 bottom-2 max-w-[90%] truncate rounded bg-black/55 px-1.5 py-0.5 text-[10px] text-white/85 hover:text-white"
            >
              {credit.artist === "Unknown author" ? "Portrait" : credit.artist} · {credit.license} · Wikimedia
              Commons
            </a>
          )}
        </div>

        <div className="min-w-0">
          <Link
            href={shelf.href}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-bold",
              style.softBg,
              style.ink,
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", style.fill)} aria-hidden="true" />
            {shelf.label}
            {character.famousType === "historical" && " · Historical"}
          </Link>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">
            {character.name}
            {character.age ? <span className="text-muted font-semibold"> {character.age}</span> : null}
          </h1>
          <p className="mt-2 text-lg">{character.hook}</p>

          <div className="text-muted mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            {showUsageStats && (
              <span className="flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {formatCount(character.messages)} messages
              </span>
            )}
            <span>by {character.creatorName}</span>
          </div>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
            {character.tags.map((t) => (
              <li key={t}>
                <Link
                  href={exploreHref({ tag: t })}
                  className="border-border hover:bg-surface block rounded-md border px-2.5 py-1 text-xs font-medium"
                >
                  {t}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {viewer && supabaseConfigured ? (
              <form action={startChat}>
                <input type="hidden" name="character_id" value={id} />
                <button type="submit" className={buttonClass({ size: "lg" })}>
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Start chat
                </button>
              </form>
            ) : (
              <Link href={signupHref(`/app/c/${id}`)} className={buttonClass({ size: "lg" })}>
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Start chat
              </Link>
            )}
            {viewer && supabaseConfigured && (
              <form action={toggleFavorite}>
                <input type="hidden" name="character_id" value={id} />
                <input type="hidden" name="favorited" value={favorited ? "1" : "0"} />
                <button
                  type="submit"
                  aria-pressed={favorited}
                  className={buttonClass({ variant: "secondary", size: "lg" })}
                >
                  <Heart
                    className={cn("h-4 w-4", favorited && "text-lover-ink fill-current")}
                    aria-hidden="true"
                  />
                  {favorited ? "Liked" : "Like"}
                  {character.likeCount > 0 ? ` · ${character.likeCount}` : ""}
                </button>
              </form>
            )}
            <ReportButton targetType="character" targetId={id} />
          </div>
          <p className="text-muted mt-3 flex items-center gap-1.5 text-xs">
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            An AI tutor in the style of {character.name}, not the real person.
          </p>

          {viewer && supabaseConfigured && (
            <section aria-labelledby="bond-scenes" className="mt-6 space-y-4">
              <h2 id="bond-scenes" className="sr-only">
                Your progress and sessions
              </h2>
              <BondMeter xp={bondXp} category={character.category} className="max-w-sm" />
              <div>
                <h3 className="text-muted text-xs font-bold tracking-[0.08em] uppercase">Start a session</h3>
                <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {scenes.map((sc) => {
                    const locked = level < sc.minLevel;
                    return (
                      <li key={sc.id}>
                        <form action={startScene}>
                          <input type="hidden" name="character_id" value={id} />
                          <input type="hidden" name="scene_id" value={sc.id} />
                          <button
                            type="submit"
                            disabled={locked}
                            title={locked ? `Unlocks at level ${sc.minLevel}` : sc.prompt}
                            className={cn(
                              "border-border flex h-full w-full flex-col items-start gap-1 rounded-xl border p-3 text-left text-sm transition-colors",
                              locked
                                ? "bg-surface-2 text-muted cursor-not-allowed"
                                : "bg-surface hover:border-text",
                            )}
                          >
                            <span className="text-lg" aria-hidden="true">
                              {locked ? "🔒" : sc.emoji}
                            </span>
                            <span className="font-bold">{sc.title}</span>
                            {locked && <span className="text-[11px]">Lv {sc.minLevel}</span>}
                          </button>
                        </form>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          )}

          {viewer && character.creatorId === viewer.user.id && (
            <OwnerPanel
              id={character.id}
              visibility={character.visibility}
              status={character.status}
              note={character.moderationNote}
            />
          )}

          <section className="border-border mt-8 space-y-5 border-t pt-6">
            <div>
              <h2 className="text-muted text-xs font-bold tracking-[0.08em] uppercase">About</h2>
              <p className="mt-2 leading-relaxed">{character.description}</p>
            </div>
            {!character.creatorId && (
              <TryAsking
                characterId={id}
                questions={tutorStarters(subject?.id, bio?.knownFor)}
                signedIn={Boolean(viewer && supabaseConfigured)}
                signupHref={signupHref(`/app/c/${id}`)}
                newChat={newChat}
              />
            )}
          </section>
        </div>
      </div>

      {bio && <TutorBio name={character.name} bio={bio} />}

      {guideLinks.length > 0 && (
        <section aria-labelledby="guides-to-read" className="border-border mt-10 border-t pt-6">
          <h2 id="guides-to-read" className="text-xl font-extrabold tracking-[-0.02em]">
            {subject ? `${subject.label} guides to read` : "Guides to read"}
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {guideLinks.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="border-border hover:border-primary bg-surface block h-full rounded-xl border p-3"
                >
                  <span className="block font-semibold">{g.title}</span>
                  <span className="text-muted mt-1 line-clamp-2 block text-sm">{g.description}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            <Link href="/guides" className="underline underline-offset-2">
              All guides
            </Link>{" "}
            ·{" "}
            <Link href="/formula-sheets" className="underline underline-offset-2">
              Free formula sheets
            </Link>
          </p>
        </section>
      )}

      {more.length > 0 && (
        <section aria-labelledby="more-like" className="border-border mt-10 border-t pt-6">
          <h2 id="more-like" className="text-xl font-extrabold tracking-[-0.02em]">
            More {shelf.label} tutors
          </h2>
          <div className="mt-4">
            <CharacterGrid initial={more} initialNextOffset={null} query="" />
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs) }} />
      {bio && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd(personJsonLd(character.name, bio, `${siteConfig.url}/app/c/${character.id}`)),
          }}
        />
      )}
    </div>
  );
}

function AdultGate({ id, signedIn }: { id: string; signedIn: boolean }) {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <p className="text-2xl font-extrabold tracking-[-0.02em]">This character is 18+</p>
      <p className="text-muted mt-2 text-sm">
        {signedIn ? "Confirm your age to continue." : "Log in and confirm your age to continue."}
      </p>
      <Link
        href={`/login?next=${encodeURIComponent(`/app/c/${id}`)}`}
        className={buttonClass({ className: "mt-6" })}
      >
        {signedIn ? "Confirm age" : "Log in"}
      </Link>
    </div>
  );
}
