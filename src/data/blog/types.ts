/**
 * Blog articles are plain data, like the legal pages: no Markdown parser, no CMS.
 * Text fields accept two inline marks: **bold** and [link text](/path or https://…).
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  /** A highlighted aside: a tip, a safety note or a disclosure. */
  | { type: "note"; text: string }
  /** A call to action box. `href` is a site path (quiz, audience page, sign-up). */
  | { type: "cta"; title: string; text: string; href: string; label: string };

export type BlogTopic =
  | "Alternatives"
  | "Guides"
  | "Roleplay"
  | "Romance"
  | "Friendship"
  | "History"
  | "Conversation"
  | "Creativity"
  | "Wellbeing";

export type BlogPost = {
  slug: string;
  /** The H1 and the <title>. Keep it under ~65 characters for search results. */
  title: string;
  /** Meta description: 120–160 characters. */
  description: string;
  /** The main search phrase this article targets (from the keyword research). */
  keyword: string;
  topic: BlogTopic;
  /** ISO dates (YYYY-MM-DD). */
  published: string;
  updated?: string;
  /** One or two sentences shown under the title and on the blog index. */
  intro: string;
  body: Block[];
  /** Shown as a FAQ section and marked up as FAQPage for search engines. */
  faq?: { q: string; a: string }[];
};
