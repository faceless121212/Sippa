import type { Block, BlogPost } from "./types";
import { bestAiGirlfriendApps } from "./posts/best-ai-girlfriend-apps";
import { christmasAlone } from "./posts/christmas-alone";
import { pickUpLines } from "./posts/pick-up-lines";
import { questionsToAskYourGirlfriend } from "./posts/questions-to-ask-your-girlfriend";
import { bestAiRoleplay } from "./posts/best-ai-roleplay-platforms";
import { characterAiAlternatives } from "./posts/character-ai-alternatives";
import { janitorAiAlternatives } from "./posts/janitor-ai-alternatives";
import { roleplayIdeas } from "./posts/roleplay-ideas";
import { funHistoryFacts } from "./posts/fun-history-facts";
import { ocIdeas } from "./posts/oc-ideas";
import { questionsToAskYourBoyfriend } from "./posts/questions-to-ask-your-boyfriend";
import { thingsToDoWhenBored } from "./posts/things-to-do-when-bored";
import { whatToDoWhenYouCantSleep } from "./posts/what-to-do-when-you-cant-sleep";
import { wouldYouRatherQuestions } from "./posts/would-you-rather-questions";

export type { Block, BlogPost } from "./types";

/** Newest first. Add a post by writing a file in ./posts and listing it here. */
export const posts: BlogPost[] = [
  characterAiAlternatives,
  janitorAiAlternatives,
  bestAiRoleplay,
  bestAiGirlfriendApps,
  roleplayIdeas,
  wouldYouRatherQuestions,
  questionsToAskYourBoyfriend,
  thingsToDoWhenBored,
  ocIdeas,
  funHistoryFacts,
  whatToDoWhenYouCantSleep,
  christmasAlone,
  pickUpLines,
  questionsToAskYourGirlfriend,
].sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Same topic first, then the newest others. */
export function relatedPosts(slug: string, count: number): BlogPost[] {
  const self = getPost(slug);
  const others = posts.filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.topic === self?.topic);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, count);
}

function blockText(b: Block): string {
  switch (b.type) {
    case "ul":
    case "ol":
      return b.items.join(" ");
    case "table":
      return [...b.head, ...b.rows.flat()].join(" ");
    case "cta":
      return `${b.title} ${b.text}`;
    default:
      return b.text;
  }
}

export function wordCount(post: BlogPost): number {
  const text = [post.intro, ...post.body.map(blockText), ...(post.faq ?? []).flatMap((f) => [f.q, f.a])].join(
    " ",
  );
  return text.split(/\s+/).filter(Boolean).length;
}

/** At ~230 words a minute, rounded up. */
export function readingMinutes(post: BlogPost): number {
  return Math.max(1, Math.ceil(wordCount(post) / 230));
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
