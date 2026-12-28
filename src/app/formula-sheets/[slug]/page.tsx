import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideHeader } from "@/components/guides/GuideParts";
import { Footer } from "@/components/landing/Footer";
import { buttonClass } from "@/components/ui/button";
import { getGuide } from "@/content/guides";
import {
  formulaCount,
  formulaSheetPath,
  formulaSheetPdf,
  formulaSheets,
  formulaSheetSlugs,
  getFormulaSheet,
} from "@/content/formula-sheets";
import { examForSheet } from "@/lib/exam/exams";
import { formulaHtml, formulaSheetJsonLd } from "@/lib/formula-sheets/render";
import { appUrl } from "@/lib/paths";
import { jsonLd, socialMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return formulaSheetSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getFormulaSheet((await params).slug);
  if (!s) return {};
  const path = formulaSheetPath(s.slug);
  return {
    title: { absolute: s.seoTitle },
    description: s.description,
    keywords: s.keywords,
    alternates: { canonical: path },
    ...socialMeta(s.seoTitle, s.description, path),
  };
}

export default async function FormulaSheetPage({ params }: Props) {
  const s = getFormulaSheet((await params).slug);
  if (!s) notFound();
  const exam = examForSheet(s.slug);
  const guides = s.relatedGuides.map(getGuide).filter((g) => g !== undefined);
  const others = formulaSheets.filter((o) => o.slug !== s.slug);
  const updated = new Date(`${s.updated}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <GuideHeader />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-muted text-sm">
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/formula-sheets" className="hover:underline">
            Formula sheets
          </Link>
        </nav>
        <p className="text-primary-ink mt-6 text-sm font-bold tracking-wide uppercase">{s.board}</p>
        <h1 className="font-display mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{s.title}</h1>
        <p className="text-muted mt-4 text-lg">{s.dek}</p>
        <p className="text-muted mt-3 text-sm">
          {formulaCount(s)} formulas · By the Sippa team · Updated <time dateTime={s.updated}>{updated}</time>
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={formulaSheetPdf(s.slug)} download className={buttonClass({})}>
            Download the free PDF
          </a>
          {exam && (
            <a href={appUrl(`/app/exam?e=${exam.id}`)} className={buttonClass({ variant: "secondary" })}>
              Take a timed practice paper
            </a>
          )}
          <a href={appUrl(`/app/c/${s.tutor.id}`)} className={buttonClass({ variant: "ghost" })}>
            Practise these with {s.tutor.name}
          </a>
        </div>

        <aside className="border-border mt-6 rounded-2xl border p-4 text-sm">
          {s.reference ? (
            <p>
              <strong>Our own compilation, not an official sheet.</strong> <Badge given={false} reference />{" "}
              marks the core formulas most courses expect you to know by heart, and <Badge given reference />{" "}
              the ones you&apos;d normally look up. If your exam gives you a sheet, check your exam
              board&apos;s current version before the exam.
            </p>
          ) : (
            <p>
              <strong>Our own compilation, not the official sheet.</strong> Formulas are labelled{" "}
              <Badge given /> when exam boards normally print them on the reference sheet, and{" "}
              <Badge given={false} /> when you&apos;re expected to know them. Sheets change between years, so
              check your exam board&apos;s current sheet before the exam.
            </p>
          )}
        </aside>

        <nav aria-labelledby="toc" className="border-border mt-6 rounded-2xl border p-5">
          <h2 id="toc" className="text-sm font-bold">
            On this sheet
          </h2>
          <ol className="mt-2 grid list-decimal gap-1 pl-5 text-sm sm:grid-cols-2">
            {s.sections.map((sec) => (
              <li key={sec.title}>
                <a href={`#${anchor(sec.title)}`} className="hover:text-primary-ink hover:underline">
                  {sec.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {s.sections.map((sec) => (
          <section key={sec.title} aria-labelledby={anchor(sec.title)} className="mt-10">
            <h2 id={anchor(sec.title)} className="font-display text-2xl font-bold">
              {sec.title}
            </h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {sec.formulas.map((f) => (
                <li key={f.name} className="border-border flex flex-col rounded-xl border p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold">{f.name}</h3>
                    <Badge given={f.given} reference={s.reference} />
                  </div>
                  <div
                    className="my-2 overflow-x-auto text-[15px]"
                    dangerouslySetInnerHTML={{ __html: formulaHtml(f.tex) }}
                  />
                  {f.vars && <p className="text-muted text-xs">{f.vars}</p>}
                  <p className="mt-1 text-sm">
                    <span className="font-semibold">Use it for:</span> {f.use}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="tips" className="mt-12">
          <h2 id="tips" className="font-display text-2xl font-bold">
            Exam-day tips
          </h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {s.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <aside className="bg-primary/10 border-primary/30 mt-10 rounded-2xl border p-6">
          <h2 className="font-display text-xl font-bold">Knowing the formula isn&apos;t the hard part</h2>
          <p className="mt-2 text-sm">
            Choosing the right one is. Practise {s.exam} questions with an AI portrayal of {s.tutor.name} on
            Sippa: the tutor gives hints instead of answers, checks every calculation with a real calculator,
            and remembers which topics you find hard. Free to start. (Disclosure: Sippa publishes this page.)
          </p>
          <a href={appUrl(`/app/c/${s.tutor.id}`)} className={buttonClass({ className: "mt-4" })}>
            Practise with {s.tutor.name}
          </a>
        </aside>

        <section aria-labelledby="faq" className="mt-12">
          <h2 id="faq" className="font-display text-2xl font-bold">
            Frequently asked questions
          </h2>
          <div className="mt-4 space-y-3">
            {s.faq.map((f) => (
              <details key={f.q} className="border-border rounded-xl border p-4">
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className="text-muted mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {guides.length > 0 && (
          <section aria-labelledby="deeper" className="mt-12">
            <h2 id="deeper" className="font-display text-2xl font-bold">
              Go deeper
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="hover:text-primary-ink underline">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="more" className="mt-12">
          <h2 id="more" className="font-display text-2xl font-bold">
            More formula sheets
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={formulaSheetPath(o.slug)} className="hover:text-primary-ink underline">
                  {o.exam} formula sheet
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
      {formulaSheetJsonLd(s).map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(d) }} />
      ))}
    </>
  );
}

const anchor = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function Badge({ given, reference }: { given: boolean; reference?: boolean }) {
  return (
    <span
      className={cn(
        "inline-block shrink-0 rounded px-1.5 py-0.5 text-[11px] font-bold whitespace-nowrap",
        given ? "bg-surface-2 text-muted" : "bg-primary/20 text-primary-ink",
      )}
    >
      {given ? (reference ? "Look it up" : "On the sheet") : "Memorize"}
    </span>
  );
}
