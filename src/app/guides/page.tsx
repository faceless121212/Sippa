import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/landing/Footer";
import { GuideHeader, Stars, TutorCta } from "@/components/guides/GuideParts";
import { guides, KIND_LABEL } from "@/content/guides";
import type { Guide } from "@/content/guides/types";
import { guidePath } from "@/lib/guides/render";
import { socialMeta } from "@/lib/seo";

const title = "STEM Learning Guides: App Reviews & AI Study Tips";
const description =
  "Honest reviews of STEM learning apps like Brilliant and Khan Academy, the best AI tools for maths, physics, chemistry and coding, and how to study with AI.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/guides" },
  ...socialMeta(title, description, "/guides"),
};

const SECTIONS: { kinds: Guide["kind"][]; heading: string; blurb: string }[] = [
  {
    kinds: ["review", "comparison"],
    heading: "Reviews & comparisons",
    blurb: "Is it worth it? What's better?",
  },
  { kinds: ["best"], heading: "Best tools", blurb: "Ranked shortlists for each subject." },
  { kinds: ["howto"], heading: "Study with AI", blurb: "How chatbots and tutors make you better at STEM." },
  {
    kinds: ["explainer"],
    heading: "STEM explained",
    blurb: "Core ideas in maths, physics, chemistry and CS, made clear.",
  },
];

export default function GuidesIndex() {
  return (
    <>
      <GuideHeader />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">STEM learning guides</h1>
        <p className="text-muted mt-4 max-w-2xl text-lg">{description}</p>
        <p className="mt-3 text-sm">
          Revising for an exam? Get the{" "}
          <Link href="/formula-sheets" className="font-semibold underline">
            free formula sheets
          </Link>{" "}
          for AP, GCSE and A-level, with every formula explained.
        </p>
        {SECTIONS.map((s) => {
          const list = guides.filter((g) => s.kinds.includes(g.kind));
          if (!list.length) return null;
          return (
            <section key={s.heading} className="mt-12">
              <h2 className="font-display text-2xl font-bold">{s.heading}</h2>
              <p className="text-muted mt-1 text-sm">{s.blurb}</p>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={guidePath(g.slug)}
                      className="border-border hover:border-primary flex h-full flex-col rounded-2xl border p-5"
                    >
                      <span className="text-primary-ink text-xs font-bold uppercase">
                        {KIND_LABEL[g.kind]}
                      </span>
                      <span className="font-display mt-2 text-lg font-bold">{g.title}</span>
                      <span className="text-muted mt-2 line-clamp-3 text-sm">{g.description}</span>
                      {g.verdict?.rating !== undefined && (
                        <span className="mt-auto pt-3">
                          <Stars rating={g.verdict.rating} />
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <TutorCta />
      </main>
      <Footer />
    </>
  );
}
