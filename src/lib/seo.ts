import type { CategoryId } from "@/config/categories";

/**
 * Search-engine rules shared by page metadata and the sitemap, so the two never disagree
 * about which pages Google should index.
 */

/** User-made characters need at least this much description before search engines see them. */
export const MIN_INDEXABLE_DESCRIPTION = 120;

type IndexCheck = {
  category: CategoryId;
  visibility: "private" | "unlisted" | "public";
  status: "draft" | "pending" | "approved" | "hidden";
  creatorId: string | null;
  description: string;
};

/**
 * Should a character page be in search results? Only public, approved characters, never the
 * 18+ Lover category (signed-out visitors and crawlers can't see those anyway), and community
 * characters only once they have a real description — thin pages drag the whole site down.
 */
export function isIndexableCharacter(c: IndexCheck): boolean {
  if (c.category === "lover") return false;
  if (c.visibility !== "public" || c.status !== "approved") return false;
  if (c.creatorId && c.description.trim().length < MIN_INDEXABLE_DESCRIPTION) return false;
  return true;
}

const CATEGORY_NOUN: Record<CategoryId, string> = {
  lover: "AI companion",
  friend: "AI friend",
  famous: "AI character",
};

/** "Chat with Marie Curie — AI character" (the layout template adds " · Sippa"). */
export function characterTitle(name: string, category: CategoryId): string {
  return `Chat with ${name} — ${CATEGORY_NOUN[category]}`;
}

/** A meta description of at most ~160 characters, cut on a word boundary. */
export function metaDescription(...parts: (string | undefined)[]): string {
  const text = parts
    .filter(Boolean)
    .map((p) => p!.trim().replace(/\s+/g, " "))
    .join(" ");
  if (text.length <= 160) return text;
  const cut = text.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 100 ? cut.lastIndexOf(" ") : 157).replace(/[\s,.;:—-]+$/, "")}…`;
}

/** Explore URLs worth indexing: the main list and one category or tag. Filters, search and sorts aren't. */
export function isIndexableExplore(p: {
  q?: string;
  gender?: string;
  badge?: string;
  sort: string;
  offset: number;
  category?: CategoryId;
}): boolean {
  return !p.q && !p.gender && !p.badge && p.sort === "popular" && p.offset === 0 && p.category !== "lover";
}

/** Serialises JSON-LD for a <script> tag without letting "</script>" break out. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Open Graph + Twitter fields for a page. Next.js replaces (doesn't merge) the layout's
 * openGraph object, so every page that sets its own also needs the site-wide fields. Pass an
 * image, or give the page's folder its own opengraph-image file, or it shares with no picture.
 */
export function socialMeta(title: string, description: string, path: string, image?: string) {
  const images = image ? { images: [{ url: image }] } : {};
  return {
    openGraph: { type: "website" as const, siteName: "Sippa", title, description, url: path, ...images },
    twitter: { card: "summary_large_image" as const, title, description, ...images },
  };
}
