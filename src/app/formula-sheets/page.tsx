import type { Metadata } from "next";
import Link from "next/link";
import { GuideHeader } from "@/components/guides/GuideParts";
import { Footer } from "@/components/landing/Footer";
import { formulaCount, formulaSheetPath, formulaSheetPdf, formulaSheets } from "@/content/formula-sheets";
import { socialMeta } from "@/lib/seo";

const title = "Free Exam Formula Sheets (PDF): AP, GCSE, A-Level";
const description =
  "Free formula sheets for AP Statistics, AP Physics 1 and 2, AP Chemistry, GCSE Physics and A-level Maths, with every formula explained. Download the PDFs.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/formula-sheets" },
  ...socialMeta(title, description, "/formula-sheets"),
};

export default function FormulaSheetsHub() {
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
          Exam formula sheets
        </h1>
        <p className="text-muted mt-4 text-lg">
          Every formula for the exam on one page, with what each symbol means, when to use it, and which ones
          you have to memorize. Each sheet is a free, printable PDF.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {formulaSheets.map((s) => (
            <li key={s.slug} className="border-border flex flex-col rounded-2xl border p-5">
              <p className="text-primary-ink text-xs font-bold tracking-wide uppercase">{s.board}</p>
              <h2 className="font-display mt-1 text-xl font-bold">
                <Link href={formulaSheetPath(s.slug)} className="hover:underline">
                  {s.exam} formula sheet
                </Link>
              </h2>
              <p className="text-muted mt-2 flex-1 text-sm">{s.dek}</p>
              <p className="mt-3 text-sm">
                {formulaCount(s)} formulas ·{" "}
                <a href={formulaSheetPdf(s.slug)} download className="underline">
                  PDF
                </a>
              </p>
            </li>
          ))}
        </ul>
        <p className="text-muted mt-10 text-sm">
          Want the ideas behind the formulas? Read the{" "}
          <Link href="/guides" className="underline">
            guides
          </Link>
          .
        </p>
      </main>
      <Footer />
    </>
  );
}
