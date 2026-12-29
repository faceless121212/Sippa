import type { Metadata } from "next";
import Link from "next/link";
import { BlogHeader } from "@/components/blog/BlogHeader";
import { Footer } from "@/components/landing/Footer";
import { formatPostDate, posts } from "@/data/blog";

export const metadata: Metadata = {
  title: { absolute: "Sippa Blog: AI tutors, study tools and learning with AI" },
  description:
    "Honest guides to AI learning apps, study tools and getting more out of AI tutors, from the team behind Sippa. For maths, physics, chemistry and CS.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  return (
    <>
      <BlogHeader />
      <main id="main" className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">The Sippa Blog</h1>
        <p className="mt-3 text-lg font-semibold">
          Honest guides to AI learning apps and study tools. For step-by-step topic explainers, see the{" "}
          <Link href="/guides" className="underline">
            guides
          </Link>
          .
        </p>
        <ul className="mt-10 space-y-4">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="border-border hover:border-primary bg-surface block rounded-2xl border p-5 transition-colors"
              >
                <p className="text-primary-ink text-sm font-bold">
                  {p.topic} · <time dateTime={p.published}>{formatPostDate(p.published)}</time>
                </p>
                <h2 className="font-display mt-1 text-xl font-extrabold">{p.title}</h2>
                <p className="mt-2">{p.intro}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
