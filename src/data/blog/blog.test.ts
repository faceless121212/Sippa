import { describe, expect, it } from "vitest";
import { seedCharacters as characters } from "@/data/characters";
import type { Block } from "./types";
import { getPost, posts, readingMinutes, relatedPosts } from ".";

/** Site pages an article may link to, besides other posts and character pages. */
const KNOWN_PATHS = new Set([
  "/",
  "/love",
  "/friends",
  "/history",
  "/quiz/love",
  "/quiz/friends",
  "/quiz/history",
  "/blog",
  "/app",
  "/app/create",
  "/app/explore",
]);

function texts(b: Block): string[] {
  switch (b.type) {
    case "ul":
    case "ol":
      return b.items;
    case "table":
      return [...b.head, ...b.rows.flat()];
    case "cta":
      return [b.title, b.text];
    default:
      return [b.text];
  }
}

function linksIn(text: string): string[] {
  return [...text.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)].map((m) => m[1]);
}

describe("blog posts", () => {
  it("have unique, URL-safe slugs", () => {
    const slugs = posts.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("have search-friendly titles and descriptions", () => {
    for (const p of posts) {
      expect(p.title.length, p.slug).toBeLessThanOrEqual(65);
      expect(p.description.length, p.slug).toBeGreaterThanOrEqual(110);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(165);
      expect(p.keyword.length, p.slug).toBeGreaterThan(0);
    }
  });

  it("have valid dates and are sorted newest first", () => {
    for (const p of posts) {
      expect(Number.isNaN(Date.parse(p.published)), p.slug).toBe(false);
      if (p.updated) expect(p.updated >= p.published, p.slug).toBe(true);
    }
    const dates = posts.map((p) => p.published);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("only link to pages that exist", () => {
    const characterIds = new Set(characters.map((c) => c.id));
    for (const p of posts) {
      const all = [p.intro, ...p.body.flatMap(texts), ...(p.faq ?? []).flatMap((f) => [f.q, f.a])];
      const hrefs = [...all.flatMap(linksIn), ...p.body.flatMap((b) => (b.type === "cta" ? [b.href] : []))];
      for (const href of hrefs) {
        if (/^https:\/\//.test(href)) continue;
        const blog = href.match(/^\/blog\/(.+)$/);
        const character = href.match(/^\/app\/c\/(.+)$/);
        if (blog) expect(getPost(blog[1]), `${p.slug} → ${href}`).toBeDefined();
        else if (character) expect(characterIds.has(character[1]), `${p.slug} → ${href}`).toBe(true);
        else expect(KNOWN_PATHS.has(href), `${p.slug} → ${href}`).toBe(true);
      }
    }
  });

  it("are substantial articles with an H2 outline", () => {
    for (const p of posts) {
      expect(readingMinutes(p), p.slug).toBeGreaterThanOrEqual(4);
      expect(p.body.filter((b) => b.type === "h2").length, p.slug).toBeGreaterThanOrEqual(4);
    }
  });

  it("suggest related posts without repeating the current one", () => {
    for (const p of posts) {
      const related = relatedPosts(p.slug, 3);
      expect(related.map((r) => r.slug)).not.toContain(p.slug);
      expect(related.length).toBe(Math.min(3, posts.length - 1));
    }
  });
});
