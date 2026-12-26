import { describe, expect, it } from "vitest";
import { guides, guideSlugs } from "./index";
import { headings, renderMarkdown, withHeadingIds } from "@/lib/guides/render";

describe("guides", () => {
  it("has unique slugs and keywords", () => {
    expect(new Set(guideSlugs).size).toBe(guideSlugs.length);
    const kws = guides.map((g) => g.keyword);
    expect(new Set(kws).size).toBe(kws.length);
  });

  for (const g of guides) {
    describe(g.slug, () => {
      it("fits search-result length limits", () => {
        expect(g.seoTitle.length).toBeLessThanOrEqual(60);
        expect(g.description.length).toBeLessThanOrEqual(160);
        expect(g.description.length).toBeGreaterThan(70);
      });

      it("links only to guides that exist", () => {
        for (const r of g.related) expect(guideSlugs).toContain(r);
        const internal = [...g.body.matchAll(/\]\((\/guides\/[^)#\s]+)/g)].map((m) =>
          m[1].slice("/guides/".length),
        );
        for (const slug of internal) expect(guideSlugs, `${g.slug} links to /guides/${slug}`).toContain(slug);
      });

      it("has a substantial body, sections and FAQ", () => {
        expect(g.body.split(/\s+/).length).toBeGreaterThan(900);
        expect(headings(g.body).length).toBeGreaterThanOrEqual(4);
        expect(g.faq.length).toBeGreaterThanOrEqual(4);
      });

      it("discloses Sippa whenever it is mentioned, and never rates it", () => {
        if (/Sippa/.test(g.body)) expect(g.body).toMatch(/Disclosure/i);
        for (const p of g.picks ?? []) if (p.ours) expect(p.rating).toBeUndefined();
      });

      it("renders headings with anchor ids", () => {
        const html = withHeadingIds(renderMarkdown(g.body));
        for (const h of headings(g.body)) expect(html).toContain(`id="${h.id}"`);
      });
    });
  }
});

describe("renderMarkdown math", () => {
  it("typesets \\( \\) and \\[ \\] with KaTeX and leaves prices alone", () => {
    const html = renderMarkdown(String.raw`Costs $5. Inline \(a_1 * b_2\) here.

\[ \frac{d}{dx} x^2 = 2x \]`);
    expect(html).toContain("katex");
    expect(html).toContain("guide-math");
    expect(html).toContain("$5");
    expect(html).not.toContain("@@MATH");
    expect(html).not.toContain("<em>");
  });
});
