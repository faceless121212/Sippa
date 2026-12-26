import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/landing/Footer";
import {
  AtAGlance,
  GuideHeader,
  PicksTable,
  ProsCons,
  TutorCta,
  VerdictBox,
} from "@/components/guides/GuideParts";
import { getGuide, guideSlugs, KIND_LABEL } from "@/content/guides";
import { characterById } from "@/data/characters";
import { guideLesson } from "@/lib/tutor/guide-lesson";
import { guideJsonLd, guidePath, headings, renderMarkdown, withHeadingIds } from "@/lib/guides/render";
import { jsonLd, socialMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guideSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  const path = guidePath(g.slug);
  const social = socialMeta(g.seoTitle, g.description, path);
  return {
    title: { absolute: g.seoTitle },
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: path },
    ...social,
    openGraph: { ...social.openGraph, type: "article", publishedTime: g.published, modifiedTime: g.updated },
  };
}

const fmt = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();

  const toc = headings(g.body);
  const html = withHeadingIds(renderMarkdown(g.body));
  const related = g.related.map(getGuide).filter((r) => r !== undefined);

  return (
    <>
      <GuideHeader />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-muted text-sm">
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/guides" className="hover:underline">
            Guides
          </Link>
        </nav>
        <p className="text-primary-ink mt-6 text-sm font-bold tracking-wide uppercase">
          {KIND_LABEL[g.kind]}
        </p>
        <h1 className="font-display mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{g.title}</h1>
        <p className="text-muted mt-4 text-lg">{g.dek}</p>
        <p className="text-muted mt-4 text-sm">
          By the Sippa team · Updated <time dateTime={g.updated}>{fmt(g.updated)}</time>
        </p>

        {g.verdict && <VerdictBox verdict={g.verdict} />}
        {g.pros && g.cons && <ProsCons pros={g.pros} cons={g.cons} />}
        {g.atAGlance && <AtAGlance rows={g.atAGlance} />}
        {g.picks && <PicksTable picks={g.picks} />}

        {toc.length > 2 && (
          <nav aria-labelledby="toc" className="border-border mt-8 rounded-2xl border p-5">
            <h2 id="toc" className="text-sm font-bold">
              In this guide
            </h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
              {toc.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="hover:text-primary-ink hover:underline">
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <article className="guide-prose mt-8" dangerouslySetInnerHTML={{ __html: html }} />

        <TutorCta lesson={lessonCta(g)} />

        <section aria-labelledby="faq" className="mt-12">
          <h2 id="faq" className="font-display text-2xl font-bold">
            Frequently asked questions
          </h2>
          <div className="mt-4 space-y-3">
            {g.faq.map((f) => (
              <details key={f.q} className="border-border rounded-xl border p-4">
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className="text-muted mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="method" className="border-border mt-10 border-t pt-6 text-sm">
          <h2 id="method" className="font-bold">
            How we evaluate
          </h2>
          <p className="text-muted mt-2">{g.methodology}</p>
          {g.sources && g.sources.length > 0 && (
            <>
              <h3 className="mt-4 font-bold">Sources</h3>
              <ul className="text-muted mt-1 list-disc pl-5">
                {g.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-2">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-10">
            <h2 id="related" className="font-display text-xl font-bold">
              Keep reading
            </h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={guidePath(r.slug)}
                    className="border-border hover:border-primary block h-full rounded-xl border p-4"
                  >
                    <span className="text-muted text-xs font-bold uppercase">{KIND_LABEL[r.kind]}</span>
                    <span className="mt-1 block font-semibold">{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
      {guideJsonLd(g).map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(d) }} />
      ))}
    </>
  );
}

function lessonCta(g: NonNullable<ReturnType<typeof getGuide>>) {
  const l = guideLesson(g);
  return l ? { slug: g.slug, topic: l.topic, tutorName: characterById(l.tutor_id)?.name } : null;
}
