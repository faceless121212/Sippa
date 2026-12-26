import { band, type TopicRow } from "@/lib/tutor/learner-model";
import type { LessonDay } from "@/lib/tutor/path-core";
import { dueTopics } from "@/lib/tutor/srs";

/**
 * Weekly progress email, pure part: what changed in the learner model since last week's
 * snapshot, mistakes the learner stopped making, and next week's goal. Sending is not wired
 * up (the app has no email provider yet); the cron route takes the snapshots and the preview
 * page shows the email.
 */

export type WeeklyInput = {
  name: string | null;
  /** Last week's snapshot, or null for the first email. */
  previous: TopicRow[] | null;
  current: TopicRow[];
  next: LessonDay | null;
  appUrl: string;
  now?: Date;
};

export type WeeklyStats = {
  practised: number;
  improved: { topic: string; from: number; to: number }[];
  newlyStrong: string[];
  mistakesFixed: { topic: string; mistake: string }[];
  dueForReview: string[];
  nextGoal: string | null;
};

export type WeeklyEmail = { subject: string; text: string; html: string; stats: WeeklyStats };

const key = (r: TopicRow) => `${r.subject}:${r.topic}`;
const WEEK_MS = 7 * 86_400_000;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function weeklyStats(input: WeeklyInput): WeeklyStats {
  const now = input.now ?? new Date();
  const before = new Map((input.previous ?? []).map((r) => [key(r), r]));
  const recent = input.current.filter((r) => now.getTime() - new Date(r.last_practiced).getTime() <= WEEK_MS);
  const improved = recent
    .map((r) => ({ topic: r.topic, from: before.get(key(r))?.mastery ?? null, to: r.mastery }))
    .filter((x): x is { topic: string; from: number; to: number } => x.from !== null && x.to > x.from)
    .sort((a, b) => b.to - b.from - (a.to - a.from))
    .slice(0, 5);
  const newlyStrong = recent
    .filter((r) => band(r.mastery) === "strong" && band(before.get(key(r))?.mastery ?? 0) !== "strong")
    .map((r) => r.topic);
  // A mistake counts as fixed when it was on last week's list and is gone now that mastery has gone up.
  const mistakesFixed = recent.flatMap((r) => {
    const prev = before.get(key(r));
    if (!prev || r.mastery <= prev.mastery) return [];
    return prev.mistakes
      .filter((m) => !r.mistakes.includes(m))
      .map((mistake) => ({ topic: r.topic, mistake }));
  });
  const weakest = [...input.current].sort((a, b) => a.mastery - b.mastery)[0];
  return {
    practised: recent.length,
    improved,
    newlyStrong,
    mistakesFixed: mistakesFixed.slice(0, 5),
    dueForReview: dueTopics(input.current, now)
      .slice(0, 3)
      .map((r) => r.topic),
    nextGoal: input.next
      ? `${input.next.topic}: ${input.next.objective}`
      : weakest
        ? `Strengthen ${weakest.topic}`
        : null,
  };
}

export function composeWeeklyEmail(input: WeeklyInput): WeeklyEmail {
  const s = weeklyStats(input);
  const hi = input.name ? `Hi ${input.name},` : "Hi,";
  const link = `${input.appUrl.replace(/\/$/, "")}/app`;
  const subject = s.practised
    ? `Your week on Sippa: ${s.practised} topic${s.practised === 1 ? "" : "s"} practised${s.newlyStrong.length ? `, ${s.newlyStrong.length} mastered` : ""}`
    : "Your tutors saved your place on Sippa";

  const sections: { title: string; lines: string[] }[] = [];
  if (s.improved.length)
    sections.push({
      title: "Biggest gains",
      lines: s.improved.map((i) => `${i.topic}: ${i.from} → ${i.to}/100`),
    });
  if (s.newlyStrong.length) sections.push({ title: "Now strong", lines: s.newlyStrong });
  if (s.mistakesFixed.length)
    sections.push({
      title: "Mistakes you stopped making",
      lines: s.mistakesFixed.map((m) => `${m.topic}: ${m.mistake}`),
    });
  if (s.dueForReview.length) sections.push({ title: "Due for a quick review", lines: s.dueForReview });
  if (s.nextGoal) sections.push({ title: "Next up", lines: [s.nextGoal] });

  const intro = s.practised
    ? `You practised ${s.practised} topic${s.practised === 1 ? "" : "s"} this week. Here's what changed.`
    : "You didn't practise this week. A 5-minute lesson is enough to keep what you've learned from fading.";
  const text = [
    hi,
    "",
    intro,
    ...sections.flatMap((sec) => ["", `${sec.title}:`, ...sec.lines.map((l) => `- ${l}`)]),
    "",
    `Start today's 5-minute lesson: ${link}`,
    "",
    "Sippa · AI tutors. You get this weekly while you're learning; turn it off in your profile.",
  ].join("\n");
  const html = `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:auto;line-height:1.5;color:#111">
<p>${esc(hi)}</p><p>${esc(intro)}</p>
${sections
  .map(
    (sec) =>
      `<h3 style="margin:20px 0 6px;font-size:15px">${esc(sec.title)}</h3><ul style="margin:0;padding-left:20px">${sec.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`,
  )
  .join("\n")}
<p style="margin-top:24px"><a href="${esc(link)}" style="background:#c6ff00;color:#000;padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700">Start today's 5-minute lesson</a></p>
<p style="color:#777;font-size:12px;margin-top:24px">Sippa · AI tutors. You get this weekly while you're learning; turn it off in your profile.</p>
</div>`;
  return { subject, text, html, stats: s };
}
