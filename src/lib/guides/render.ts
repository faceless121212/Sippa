import katex from "katex";
import { Marked } from "marked";
import { siteConfig } from "@/config/site";
import type { Guide } from "@/content/guides/types";

/**
 * Guide bodies are our own Markdown, checked into the repo, so the HTML is trusted. External
 * links open in a new tab with noopener; internal links stay as they are.
 */
const md = new Marked({ gfm: true });
md.use({
  renderer: {
    link({ href, text }) {
      const external = /^https?:\/\//.test(href);
      const attrs = external ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${href}"${attrs}>${text}</a>`;
    },
  },
});

const tex = (src: string, displayMode: boolean) =>
  katex.renderToString(src.trim(), { displayMode, throwOnError: false, output: "htmlAndMathml" });

/**
 * Math is \( … \) inline or \[ … \] display; a bare "$" is a price, not a formula. Each formula
 * is swapped for a placeholder before Markdown runs (so TeX's _ and * are never read as
 * emphasis) and typeset with KaTeX afterwards.
 */
export function renderMarkdown(src: string): string {
  const math: string[] = [];
  const hold = (html: string) => `@@MATH${math.push(html) - 1}@@`;
  const withHolders = src
    .trim()
    .replace(
      /\\\[([\s\S]+?)\\\]/g,
      (_, m: string) => `\n\n${hold(`<div class="guide-math">${tex(m, true)}</div>`)}\n\n`,
    )
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, m: string) => hold(tex(m, false)));
  return md
    .parse(withHolders, { async: false })
    .replace(/<p>@@MATH(\d+)@@<\/p>/g, (_, i: string) => math[Number(i)])
    .replace(/@@MATH(\d+)@@/g, (_, i: string) => math[Number(i)]);
}

/** "## Heading" lines become the table of contents; withHeadingIds gives the <h2>s the same ids. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function headings(body: string): { id: string; text: string }[] {
  return [...body.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), text: m[1] }));
}

function decodeEntities(s: string): string {
  return s
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

/** Adds ids to <h2> tags so the table of contents can link to them. */
export function withHeadingIds(html: string): string {
  return html.replace(/<h2>(.*?)<\/h2>/g, (_, inner: string) => {
    const plain = decodeEntities(inner.replace(/<[^>]+>/g, ""));
    return `<h2 id="${slugify(plain)}">${inner}</h2>`;
  });
}

export function guidePath(slug: string): string {
  return `/guides/${slug}`;
}

/** Structured data: Article, FAQPage, BreadcrumbList, and a Review for single-product reviews. */
export function guideJsonLd(g: Guide): object[] {
  const url = `${siteConfig.url}${guidePath(g.slug)}`;
  const org = { "@type": "Organization", name: siteConfig.name, url: siteConfig.url };
  const out: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      datePublished: g.published,
      dateModified: g.updated,
      author: org,
      publisher: org,
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${siteConfig.url}/guides` },
        { "@type": "ListItem", position: 3, name: g.title, item: url },
      ],
    },
  ];
  if (g.faq.length) {
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  if (g.kind === "review" && g.verdict?.rating && g.itemReviewed) {
    out.push({
      "@context": "https://schema.org",
      "@type": "Review",
      itemReviewed: {
        "@type": "SoftwareApplication",
        name: g.itemReviewed,
        applicationCategory: "EducationalApplication",
      },
      reviewRating: { "@type": "Rating", ratingValue: g.verdict.rating, bestRating: 5, worstRating: 1 },
      author: org,
      datePublished: g.published,
    });
  }
  return out;
}
