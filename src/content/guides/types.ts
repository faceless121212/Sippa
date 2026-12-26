/**
 * Editorial guides (/guides): reviews, comparisons, "best of" lists and how-tos,
 * written in the style of a review site, plus concept explainers. Each one targets a researched search query
 * (see docs/seo-guides-plan.md). The body is Markdown, rendered on the server. Math goes in
 * \( … \) (inline) or \[ … \] (display) and is typeset with KaTeX; write bodies with String.raw
 * so the backslashes survive.
 *
 * Editorial rules: no invented hands-on testing claims, no unverified prices (link to the
 * official pricing page instead), and a disclosure whenever Sippa itself is mentioned.
 */
export type GuideKind = "review" | "comparison" | "best" | "howto" | "explainer";

export type GuidePick = {
  name: string;
  /** One line: who it suits. */
  bestFor: string;
  /** Editorial score out of 5, from the criteria in `methodology`. */
  rating?: number;
  /** Price structure in words ("Free", "Free tier + paid plan"); never an unverified number. */
  price: string;
  url?: string;
  /** True for Sippa, so the page can label it. */
  ours?: boolean;
};

export type Guide = {
  slug: string;
  kind: GuideKind;
  /** The H1. */
  title: string;
  /** <title>, ≤ 60 characters, contains the target keyword. */
  seoTitle: string;
  /** Meta description, ≤ 160 characters. */
  description: string;
  /** Main search query this page targets, plus close variants. */
  keyword: string;
  keywords: string[];
  /** ISO dates. */
  published: string;
  updated: string;
  /** Short intro shown under the H1. */
  dek: string;
  /** For kind "review": the product reviewed (feeds Review structured data). */
  itemReviewed?: string;
  /** Review-site box at the top. */
  verdict?: {
    rating?: number;
    summary: string;
    bestFor: string[];
    skipIf: string[];
  };
  pros?: string[];
  cons?: string[];
  /** Spec-sheet rows for single-product reviews. */
  atAGlance?: [label: string, value: string][];
  /** Ranked shortlist for "best" and comparison pages. */
  picks?: GuidePick[];
  /** Markdown. */
  body: string;
  /** How the rating / ranking was decided. */
  methodology: string;
  faq: { q: string; a: string }[];
  /** Sources readers can check. */
  sources?: { label: string; url: string }[];
  related: string[];
};
