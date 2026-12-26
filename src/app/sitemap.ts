import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { listIndexableCharacters } from "@/lib/characters";
import { exploreHref } from "@/lib/explore-params";
import { subjects } from "@/config/subjects";
import { posts } from "@/data/blog";
import { legalSlugs } from "./legal/[slug]/content";
import { guides } from "@/content/guides";
import { formulaSheets } from "@/content/formula-sheets";

// Rebuilt hourly so new public characters show up without a deploy.
export const revalidate = 3600;

/**
 * Every page search engines should index. Static pages carry no lastModified: a date that
 * changes on every build teaches Google to ignore it. Character pages use their real
 * updated_at.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => `${siteConfig.url}${path === "/" ? "/" : path}`;

  let characters: Awaited<ReturnType<typeof listIndexableCharacters>> = [];
  try {
    characters = await listIndexableCharacters();
  } catch (e) {
    // A database hiccup must not take the sitemap down; the static pages still list.
    console.error("sitemap: could not list characters", e);
  }

  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url(exploreHref({})), changeFrequency: "daily", priority: 0.9 },
    // One page per subject: "Physics Tutor Online: Learn with an AI Tutor".
    ...subjects.map((s) => ({
      url: url(exploreHref({ tag: s.tag })),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...characters.map((c) => ({
      url: url(`/app/c/${c.id}`),
      ...(c.lastModified ? { lastModified: c.lastModified } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    { url: url("/guides"), changeFrequency: "weekly" as const, priority: 0.8 },
    ...guides.map((g) => ({
      url: url(`/guides/${g.slug}`),
      lastModified: g.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: url("/formula-sheets"), changeFrequency: "monthly" as const, priority: 0.8 },
    ...formulaSheets.map((s) => ({
      url: url(`/formula-sheets/${s.slug}`),
      lastModified: s.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: url("/blog"), changeFrequency: "weekly" as const, priority: 0.6 },
    ...posts.map((p) => ({
      url: url(`/blog/${p.slug}`),
      lastModified: new Date(p.updated ?? p.published),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...legalSlugs.map((slug) => ({
      url: url(`/legal/${slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
