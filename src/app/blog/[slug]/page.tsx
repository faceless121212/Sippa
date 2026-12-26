import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogHeader } from "@/components/blog/BlogHeader";
import { Inline, Prose, slugifyHeading } from "@/components/blog/Prose";
import { Footer } from "@/components/landing/Footer";
import { siteConfig } from "@/config/site";
import { formatPostDate, getPost, posts, readingMinutes, relatedPosts } from "@/data/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: { absolute: post.title },
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.published,
      modifiedTime: post.updated ?? post.published,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const toc = post.body.filter((b) => b.type === "h2");
  const related = relatedPosts(post.slug, 3);
  const url = `${siteConfig.url}/blog/${post.slug}`;
  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.published,
      dateModified: post.updated ?? post.published,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    },
  ];
  if (post.faq?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\*\*|\[|\]\([^)]*\)/g, "") },
      })),
    });
  }

  return (
    <>
      <BlogHeader />
      <main id="main" className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm font-bold">
          <Link href="/blog" className="hover:text-primary-ink">
            Blog
          </Link>{" "}
          / <span>{post.topic}</span>
        </nav>
        <article>
          <h1 className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm font-bold">
            By the Sippa team ·{" "}
            <time dateTime={post.updated ?? post.published}>
              {formatPostDate(post.updated ?? post.published)}
            </time>{" "}
            · {readingMinutes(post)} min read
          </p>
          <p className="mt-6 text-lg font-semibold">
            <Inline text={post.intro} />
          </p>

          {toc.length >= 4 && (
            <nav aria-label="In this article" className="border-border mt-8 rounded-xl border p-4">
              <p className="font-bold">In this article</p>
              <ul className="mt-2 space-y-1 text-sm font-semibold">
                {toc.map((h) => (
                  <li key={h.text}>
                    <a href={`#${slugifyHeading(h.text)}`} className="hover:text-primary-ink">
                      {h.text.replace(/\*\*/g, "")}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="mt-8">
            <Prose blocks={post.body} />
          </div>

          {post.faq && post.faq.length > 0 && (
            <section aria-labelledby="faq" className="mt-12">
              <h2 id="faq" className="font-display text-2xl font-extrabold">
                Frequently asked questions
              </h2>
              <div className="mt-4 space-y-3">
                {post.faq.map((f) => (
                  <details key={f.q} className="border-border bg-surface rounded-xl border p-4">
                    <summary className="cursor-pointer font-bold">{f.q}</summary>
                    <p className="mt-2">
                      <Inline text={f.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </article>

        {related.length > 0 && (
          <section aria-labelledby="related" className="border-border mt-14 border-t pt-8">
            <h2 id="related" className="font-display text-xl font-extrabold">
              Keep reading
            </h2>
            <ul className="mt-4 space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/blog/${r.slug}`}
                    className="hover:text-primary-ink font-bold underline-offset-2 hover:underline"
                  >
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
