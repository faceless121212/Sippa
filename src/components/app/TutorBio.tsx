import Link from "next/link";
import { getGuide } from "@/content/guides";
import type { TutorBio as Bio } from "@/data/tutor-bios";

/** "Who was Leonhard Euler?": the factual biography under a tutor's profile. */
export function TutorBio({ name, bio }: { name: string; bio: Bio }) {
  const guides = bio.guides.map(getGuide).filter((g) => g !== undefined);
  return (
    <section aria-labelledby="who-was" className="border-border mt-10 border-t pt-6">
      <h2 id="who-was" className="text-xl font-extrabold tracking-[-0.02em]">
        Who was {name}?
      </h2>
      <dl className="border-border mt-4 grid gap-px overflow-hidden rounded-xl border text-sm sm:grid-cols-3">
        {[
          ["Born", `${bio.born}, ${bio.birthPlace}`],
          ["Died", bio.died],
          ["Known for", bio.knownFor.join(" · ")],
        ].map(([k, v]) => (
          <div key={k} className="bg-surface p-3">
            <dt className="text-muted text-xs font-bold tracking-[0.08em] uppercase">{k}</dt>
            <dd className="mt-1 font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 space-y-3 leading-relaxed">
        {bio.bio
          .trim()
          .split(/\n\s*\n/)
          .map((p) => (
            <p key={p.slice(0, 32)}>{p.trim()}</p>
          ))}
      </div>
      <p className="text-muted mt-3 text-sm">
        The tutor on this page is an AI portrayal for learning, not the real {name}.{" "}
        <a href={bio.wikipedia} target="_blank" rel="noopener" className="underline underline-offset-2">
          Read more on Wikipedia
        </a>
        .
      </p>
      {guides.length > 0 && (
        <div className="mt-5">
          <h3 className="text-sm font-bold">Learn about {name.split(" ").at(-1)}&apos;s work</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="border-border hover:border-primary block rounded-lg border px-3 py-1.5 text-sm font-semibold"
                >
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/** schema.org Person for the real scientist the tutor portrays. */
export function personJsonLd(name: string, bio: Bio, pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    ...(bio.birthDate ? { birthDate: bio.birthDate } : {}),
    ...(bio.deathDate ? { deathDate: bio.deathDate } : {}),
    birthPlace: bio.birthPlace,
    knowsAbout: bio.knownFor,
    description: bio.bio.trim().split(/\n\s*\n/)[0],
    sameAs: [bio.wikipedia],
    subjectOf: { "@type": "WebPage", url: pageUrl },
  };
}
