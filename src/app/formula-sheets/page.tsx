import type { Metadata } from "next";
import Link from "next/link";
import { GuideHeader } from "@/components/guides/GuideParts";
import { Footer } from "@/components/landing/Footer";
import { siteConfig } from "@/config/site";
import {
  type FormulaSheetFamily,
  formulaCount,
  formulaSheetGroups,
  formulaSheetPath,
  formulaSheetPdf,
  formulaSheets,
} from "@/content/formula-sheets";
import { examForSheet } from "@/lib/exam/exams";
import { appUrl } from "@/lib/paths";
import { jsonLd, socialMeta } from "@/lib/seo";

const title = "Free Formula Sheets (PDF): AP, SAT, GCSE & A-Level";
const description = `${formulaSheets.length} free printable formula sheets for AP Physics, AP Chemistry, AP Stats, SAT Math, GCSE, A-level Maths, calculus and geometry, each formula explained.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/formula-sheets" },
  ...socialMeta(title, description, "/formula-sheets"),
};

const FAMILY: Record<FormulaSheetFamily, { heading: string; intro: string }> = {
  AP: {
    heading: "AP formula sheets",
    intro:
      "The College Board prints a reference sheet for each AP science and statistics exam. These sheets cover everything on it, plus the formulas the exam expects you to know without one.",
  },
  SAT: {
    heading: "SAT formula sheet",
    intro:
      "The digital SAT gives you a short reference box. This sheet covers it and the algebra, geometry and data formulas you need to know by heart for the Math section.",
  },
  GCSE: {
    heading: "GCSE formula and equation sheets",
    intro:
      "For AQA, Edexcel and OCR. GCSE Physics gives you some equations and expects you to recall the rest; GCSE Maths gives you very few. Each formula is marked so you know which is which.",
  },
  "A-level": {
    heading: "A-level formula booklets",
    intro:
      "The A-level Maths booklet in one place, with notes on which results are in the booklet and which you still have to learn.",
  },
  General: {
    heading: "Subject formula sheets",
    intro:
      "Not tied to one exam: the core formulas for calculus, physics and geometry, for class tests, homework and first-year college courses.",
  },
};

const faq = [
  {
    q: "Are these the official exam formula sheets?",
    a: "No. They are our own compilation of the formulas for each exam, written in our own words, with notes on what each symbol means and when to use it. Formulas marked as given are normally on the official sheet, but exam boards update their sheets, so check your board's current version before the exam.",
  },
  {
    q: "Are the PDFs free to download and print?",
    a: "Yes. Every sheet is free, with no sign-up. Each PDF is two or three A4 pages and prints well in black and white.",
  },
  {
    q: "What do Memorize and On the sheet mean?",
    a: "On exam sheets, Memorize marks formulas you have to know by heart because the exam does not give them to you, and On the sheet marks ones the official reference sheet normally includes. On the general calculus, physics and geometry sheets, the labels are Memorize and Look it up.",
  },
  {
    q: "How should I revise with a formula sheet?",
    a: "Do practice questions with the sheet next to you, then without it. Each time you have to look something up, note it down. That list is what to learn, and it is usually much shorter than the full sheet.",
  },
];

function hubJsonLd() {
  const url = `${siteConfig.url}/formula-sheets`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Exam formula sheets",
      description,
      url,
      isAccessibleForFree: true,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: formulaSheets.length,
        itemListElement: formulaSheets.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.title,
          url: `${siteConfig.url}${formulaSheetPath(s.slug)}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Formula sheets", item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

export default function FormulaSheetsHub() {
  const groups = formulaSheetGroups();
  return (
    <>
      <GuideHeader />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-muted text-sm">
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          / Formula sheets
        </nav>
        <h1 className="font-display mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Free exam formula sheets
        </h1>
        <p className="text-muted mt-4 text-lg">
          {formulaSheets.length} free formula sheets for AP, SAT, GCSE and A-level exams, plus general sheets
          for calculus, physics and geometry. Every sheet is a printable PDF.
        </p>
        <div className="mt-6 space-y-4">
          <p>
            Each sheet puts every formula for one exam on one page. Next to each formula you get what each
            symbol means and when to reach for it, so the sheet works for revision as well as for looking
            things up. Sheets are grouped by topic in the order most courses teach them, and each ends with
            exam-day tips and a short FAQ.
          </p>
          <p>
            Every formula carries a label. <strong>Memorize</strong> means the exam won&apos;t give it to you.{" "}
            <strong>On the sheet</strong> means the official reference sheet normally includes it, so your job
            is to know when to use it rather than to remember it. The general sheets use{" "}
            <strong>Look it up</strong> instead.
          </p>
          <p>
            The PDFs are two or three A4 pages and print cleanly in black and white. Every exam sheet also
            links to a timed practice paper for that exam, marked by an AI tutor.
          </p>
        </div>

        <nav aria-label="Jump to" className="mt-8 flex flex-wrap gap-2 text-sm">
          {groups.map((g) => (
            <a
              key={g.family}
              href={`#${g.family.toLowerCase()}`}
              className="border-border hover:border-primary rounded-full border px-3 py-1 font-semibold"
            >
              {g.family === "General" ? "Subject sheets" : g.family}
            </a>
          ))}
        </nav>

        {groups.map((g) => (
          <section key={g.family} id={g.family.toLowerCase()} className="mt-12 scroll-mt-20">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{FAMILY[g.family].heading}</h2>
            <p className="text-muted mt-2">{FAMILY[g.family].intro}</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {g.sheets.map((s) => {
                const exam = examForSheet(s.slug);
                return (
                  <li key={s.slug} className="border-border flex flex-col rounded-2xl border p-5">
                    <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">{s.board}</p>
                    <h3 className="font-display mt-1 text-xl font-bold">
                      <Link href={formulaSheetPath(s.slug)} className="hover:underline">
                        {s.exam} formula sheet
                      </Link>
                    </h3>
                    <p className="text-muted mt-2 flex-1 text-sm">{s.dek}</p>
                    <p className="mt-3 text-sm">
                      {formulaCount(s)} formulas ·{" "}
                      <a href={formulaSheetPdf(s.slug)} download className="underline">
                        PDF
                      </a>
                      {exam && (
                        <>
                          {" · "}
                          <a href={appUrl(`/app/exam?e=${exam.id}`)} className="underline">
                            Practice paper
                          </a>
                        </>
                      )}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <section aria-labelledby="how-to-use" className="mt-14">
          <h2 id="how-to-use" className="font-display text-2xl font-bold sm:text-3xl">
            How to use a formula sheet in an exam
          </h2>
          <div className="mt-4 space-y-4">
            <p>
              A formula sheet only saves you time if you already know your way around it. Students who see the
              sheet for the first time on exam day spend minutes hunting for the right line. Practise with the
              same layout all year so you know where each topic sits.
            </p>
            <ol className="list-decimal space-y-2 pl-6">
              <li>
                <strong>Know what&apos;s missing.</strong> Exam sheets leave out the basics they expect you to
                know, such as the definition of a mean or Newton&apos;s second law. Those are the formulas
                marked Memorize.
              </li>
              <li>
                <strong>Read the symbols, not just the shape.</strong> The same letter can mean different
                things on different lines. Check the variable notes before you plug numbers in.
              </li>
              <li>
                <strong>Write the formula down first.</strong> Copy it into your answer, then substitute.
                Markers often give credit for the right formula even if the arithmetic slips.
              </li>
              <li>
                <strong>Check the units.</strong> A quick unit check at the end catches most wrong formulas
                and missed conversions.
              </li>
            </ol>
            <p>
              Stuck on why a formula works? Every sheet links to guides that explain the ideas behind it, and
              an AI tutor who can walk you through a problem step by step. You can also browse all{" "}
              <Link href="/guides" className="underline">
                guides
              </Link>
              .
            </p>
          </div>
        </section>

        <section aria-labelledby="faq" className="mt-14">
          <h2 id="faq" className="font-display text-2xl font-bold sm:text-3xl">
            Frequently asked questions
          </h2>
          <dl className="mt-4 space-y-5">
            {faq.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold">{f.q}</dt>
                <dd className="text-muted mt-1">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
      {hubJsonLd().map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(d) }} />
      ))}
    </>
  );
}
