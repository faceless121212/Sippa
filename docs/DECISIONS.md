# Sippa — Decisions

Answers to the kickoff questions (spec §11), recorded 2026-09-26.

| #   | Topic                | Decision                                                                                                                                                                                                                                                                                                                                                                                     |
| --- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0   | Repo location        | `~/Sippa-app`, remote `github.com/faceless121212/Sippa.git`. Push only on explicit OK.                                                                                                                                                                                                                                                                                                       |
| 1   | Scope                | Landing page first (Phase 1), then MVP phases 2–6, stopping after each.                                                                                                                                                                                                                                                                                                                      |
| 2   | Markets / languages  | **English only.** No i18n framework for now (strings kept in components/config; easy to extract later).                                                                                                                                                                                                                                                                                      |
| 3   | Brand                | **Changed 2026-09-26:** Limitless-style neutral UI — white/#FAFAFA (light) and #121212/black (dark, **default since 2026-09-28**), grey borders, Inter only, 8–12px radii, lime `#C3FF00` buttons with black text. Logo = name-only wordmark "sippa." (lime full stop); app icon = lime flower on black (since 2026-09-27). Categories: Lover `#ED5023`, Friend `#389A57`, Famous `#0079FF`. |
| 4   | Tagline              | "Brew your perfect companion." (editable in `src/config/site.ts`).                                                                                                                                                                                                                                                                                                                           |
| 5   | Landing creator demo | Pre-made example, no real API call.                                                                                                                                                                                                                                                                                                                                                          |
| 6   | Lover content        | Romance & flirting only. No explicit content. All Lover characters are fictional adults aged ≥ 21.                                                                                                                                                                                                                                                                                           |
| 7   | Famous category      | Historical (died 70+ years ago), "inspired-by" archetypes, verified consenting creators only. No living celebrities; no romance with any real person.                                                                                                                                                                                                                                        |
| 8   | Extra sub-tags       | Section 4 list **+ K-drama style, Gaming, Study buddies** (K-drama = trope tag for fictional characters only; no real idols).                                                                                                                                                                                                                                                                |
| 9   | Minimum age          | **18 everywhere.** Under-18s cannot register.                                                                                                                                                                                                                                                                                                                                                |
| 10  | Creator input        | Both free-text prompt and 5-question quiz.                                                                                                                                                                                                                                                                                                                                                   |
| 11  | Avatar style         | **Changed 2026-09-26:** one semi-realistic digital-painting style for all characters (owner chose this over photoreal). Generated with fal.ai (`npm run avatars`). Never photographs; historical figures painted "as imagined"; every prompt states an adult subject; images labelled "AI-generated" in alt text and footer.                                                                 |
| 12  | Free creations       | 3, then Beans or Plus.                                                                                                                                                                                                                                                                                                                                                                       |
| 13  | Publishing           | Private + Unlisted at launch; Public enabled once moderation queue is live (Phase 6).                                                                                                                                                                                                                                                                                                        |
| 14  | Business model       | **Light ads on free tier + Sippa Plus + Beans.** Banner/native ads only — never interstitials, never mid-chat. Plus removes ads. Landing copy: "No chat-interrupting ads" (not "no ads").                                                                                                                                                                                                    |
| 15  | Pricing              | **€7.99/month, €59.99/year, 30 free messages/day** (all in `src/config/site.ts`).                                                                                                                                                                                                                                                                                                            |
| 16  | Accounts             | Has: Vercel, LLM, image provider. Missing: Supabase, Stripe → mocked until keys exist; setup checklist in README.                                                                                                                                                                                                                                                                            |
| 16a | LLM                  | Anthropic Claude — Sonnet-class for chat, Haiku for moderation/summaries. Model names in env.                                                                                                                                                                                                                                                                                                |
| 16b | Images               | fal.ai (stylised models).                                                                                                                                                                                                                                                                                                                                                                    |
| 17  | Company country      | **Not decided yet.** Legal pages are generic EU/GDPR placeholders flagged for a lawyer. Crisis resources are country-aware; Poland (116 123, 112) + international fallback included.                                                                                                                                                                                                         |
| 18  | Domain               | **None yet.** `NEXT_PUBLIC_SITE_URL` env var, defaults to `http://localhost:3000`.                                                                                                                                                                                                                                                                                                           |
| 19  | Analytics / errors   | **Neither for now.** Event call sites go through a no-op `track()` helper so PostHog can be added later.                                                                                                                                                                                                                                                                                     |
| 20  | Moderation           | Automated-first (blocklist + LLM check auto-hides clear violations) + owner reviews queue.                                                                                                                                                                                                                                                                                                   |
| 21  | Data access          | **Supabase client (`@supabase/supabase-js`) with generated TypeScript types — no separate ORM.** Justification: RLS policies are enforced naturally with the user's session; SQL migrations live in `supabase/migrations`; one fewer dependency.                                                                                                                                             |

## Phase 2 implementation notes

- **Under-18 sign-ups**: the brand-new auth account is deleted immediately after an under-18 date of birth is entered, and a 30-day cookie blocks the login page on that browser. No data is kept.
- **Age data** (`dob`, `is_adult`) and plan/beans/admin fields can only be written by the server (service role). Users can only update their display name (column-level grant + RLS).
- **Lover visibility** is enforced in the database (RLS policy using `current_user_is_adult()`), not just hidden in the UI.
- **Seed characters**: 24 originals in `src/data/characters.ts` (8 Lover 21+, 8 Friend, 8 Famous historical, all died 70+ years ago). Unit tests enforce these rules.
- **Without Supabase keys** the app falls back to reading seed data locally (dev convenience); auth is unavailable until keys exist.

## Phase 3 implementation notes

- **Models**: `claude-sonnet-5` for chat (effort `low` for fast replies), `claude-haiku-4-5` for rolling summaries. Both set in env.
- **Daily limit** (30 free messages, UTC days) is enforced in Postgres (`consume_message`, atomic) instead of Upstash Redis — no extra account needed, and it can't be bypassed from the client. Regenerate and edit also count. Crisis messages don't.
- **Safety order**: crisis check → minor/sexual hard block → allowance → model. Crisis messages never reach the model; the chat shows helplines (Poland: 116 123, 800 70 2222, 112; country-aware) and later replies get a "be gentle" note.
- **Prompt order**: safety rules → AI disclosure → character sheet (cached) → memories → summary → per-turn notes → last 24 messages. Summaries fold older messages every ~30 messages.
- **All message writes are server-only** (service role), so users can't forge assistant replies or reset limits. Verified by `npm run db:check`.

## Phase 4 implementation notes

- **Creator flow**: category → describe (free text) or 5-question quiz → Claude (`claude-sonnet-5`) returns strict JSON (Zod-validated structured output) → tune (edit, per-field regenerate, 4 dials, 4 portraits) → test chat (not saved, uses daily allowance, max 12 messages) → save as Private or Unlisted. Public publishing waits for the Phase 6 moderation queue (decision #13).
- **Safety layers**: (1) generation prompt refuses real living people / minors; (2) code rules — Lover 21+, no minor/school wording, living-person blocklist, historical figures died 70+ years ago, no flirting for Friend/Famous; (3) independent Haiku moderation review at save (fails closed); (4) fal.ai's own image safety checker.
- **Famous in the creator**: "Historical figure" or "Inspired-by archetype". Verified creators remain a placeholder.
- **Portraits** are copied from fal.ai to Supabase Storage (`avatars` bucket, public read, server-only writes). Only fal.ai URLs are accepted on save.
- **3 free creations**, counted on save. After that the API returns a paywall response (Beans/Plus arrive in Phase 5).
- **Private characters** are only visible to and chattable by their creator (RLS + server checks).
- **Seed content**: 40 characters (16 Lover incl. 11 women, 8 Friend, 16 Famous). Famous portraits are painted likenesses of iconic historical portraits; no living people.

## Phase 5 implementation notes (owner decisions 2026-09-26)

- **Beans buy**: extra character creations (50 Beans after the 3 free) and messages past the daily 30 (1 Bean each, only after the user taps "Continue with Beans").
- **Packs**: 200 Beans €1.99 · 600 €4.99 · 1500 €9.99 (config: `src/config/site.ts`).
- **Sippa Plus**: €7.99/month or €59.99/year; unlimited messages and creations, no ads, **300 Beans per month** (3,600 up front on yearly).
- **Demo payments (owner decision: "hardcoded for now")**: without a Stripe key, purchases go through a simulated checkout that grants Plus/Beans with no money. Only in development, or in production with `PAYMENTS_MODE=demo`. Demo Plus lasts one period and doesn't renew. Adding `STRIPE_SECRET_KEY` switches to real Stripe automatically.
- **Stripe Checkout + Customer Portal**, test mode only. Live keys are refused unless `ALLOW_LIVE_PAYMENTS=1`.
- **Fulfilment** is idempotent (ledger keyed by Checkout Session / invoice id), via the webhook and by re-checking the session on the success page. All plan/Beans changes are server-only (verified by `npm run db:check`).
- **Ads**: a single "house ad" slot for free users on Home promoting Plus; no third-party ad network or tracking yet (still flagged below). Never inside chats.

## Phase 6 implementation notes (owner decisions 2026-09-26)

- **Currency renamed to Flowers** (was Beans). Code/database names still say `beans`; only user-facing text and the icon changed.
- **Characters write to you**: a popup every 3–4 minutes (server enforces ≥170 s, max 40/day) from a character in the user's recent chats (or a popular one). Light, no guilt or pressure; stored only if the user taps Reply; switch in Settings.
- **Account deletion deletes everything** (owner choice): profile, chats, messages, memories, favourites, ledger, the user's created characters (and other users' chats with them) and their portraits; Stripe subscription cancelled.
- **Admin**: iladyga98@gmail.com. Automated-first moderation (Haiku review on each report; auto-hide on violation or 3+ open reports; official characters are never auto-hidden), human decisions in `/app/admin`, every action in `audit_log`.
- **Public publishing** is on: public characters pass automated review at save, then wait for admin approval before appearing in Explore. Rejected ones become Unlisted.
- **Google sign-in** is implemented; it needs the Google provider enabled in Supabase (see README). Until then the button explains it's not enabled.
- **Wellbeing**: gentle break reminder after an hour in a chat.

## Sign up & sign in (owner decision 2026-09-26)

- **Email + password** with separate Sign up (`/signup`) and Sign in (`/login`) pages; magic link and Google remain as alternatives.
- **Email confirmation required** before first sign-in (Supabase "Confirm email" on). Resend available; responses never reveal whether an email is registered.
- **Passwords**: 8–72 characters with a letter and a number (checked live and on the server).
- **Age check at sign-up**: date of birth is asked on the form; under-18s are refused before any account is created (30-day block cookie). The DOB is copied to the profile on first sign-in, so there's no extra onboarding step.
- **Forgot password** → emailed link → `/reset-password`.
- Attempt limits per IP/email on sign-up, sign-in, resend and reset (in-memory; Supabase also rate-limits).
- Note: Supabase's built-in email sender allows only a few emails per hour — set up custom SMTP (e.g. Resend) before launch.

## Engagement mechanics (owner picks 2026-09-26)

- **Gift flowers**: 🌷 5 · 💐 20 · 🌸 50 Flowers from the chat composer; the character reacts in voice; +2 bond XP per flower; gifts don't use the daily message allowance.
- **Bond levels** per user × character: 5 levels with category names (e.g. Lover: Stranger → Acquaintance → Crush → Sweetheart → Soulmate). XP: +1 per message, +2 per gifted flower, +3 per scene. The level is passed to the chat prompt so characters grow warmer, and it unlocks scenes.
- **Daily check-in**: 5 Flowers per UTC day; every 7th day in a row +30. Missing a day just restarts the streak — no penalty or guilt messaging.
- **Scene starters**: 4 per category (2 free, 2 unlocked at bond Lv 3/4). The character writes a scene-specific opening line (Haiku); the scene is kept in the chat prompt.
- **Moments feed** (`/app/moments` + Home strip): characters post short in-voice updates (Haiku, ≤ every 8 h per character, generated in the background). ❤️ likes; Reply drops the moment into your chat.
- **Likes & creator stats**: "Save" became ❤️ Like with public counts; creators see characters / likes / messages / chats in Profile; Home shows a Top creators board (display names only, approved public characters).
- All XP, Flowers and counts change only on the server (verified by `npm run db:check`).

## Social proof (owner picks 2026-09-28)

Shown on the signed-in Home and Moments pages. **Real data only — nothing seeded or estimated.**

- **Our promises strip:** Adults only (18+) · Never real people · Always an AI · Delete anytime · Data stored in the EU. Age is self-declared, so it doesn't say "verified". Only the database is confirmed EU-hosted, so it doesn't say "EU-hosted".
- **Live on Sippa:** anonymous events from the last 24 h, e.g. "New chat with Marie Curie · 5m". It never shows who. Private and pending characters are never shown, nor Lover characters to non-adults.
- **Real counters** (chats started · characters by the community · moments posted): hidden until there are 100 chats (`socialProof.minChatsForCounters`).
- **👍 rate of rated replies:** hidden until 30 ratings (`socialProof.minRatingsForScore`).
- Seeded `message_count` values are placeholders and stay hidden (`showUsageStats = false`) until they come from real chats.

## Character popups: first writer (owner decision 2026-09-28)

- **First popup:** within the first 2 minutes of a visit (between 1 and 2 min), provided the user isn't in a chat, a woman from the Lover category writes first. It prefers one the user already chats with, otherwise one of the popular ones. Only official, public characters are used, never users' private ones.
- **After that:** the usual rhythm of every 3–4 minutes, from the user's chats.
- **Unchanged:** adults only, can be switched off in Settings ("Characters can message me"), at least 170 s between popups, a daily cap, and never guilt-tripping.
- **Frequency:** once per browser session (sessionStorage).

## Character reactions on Moments (owner decision 2026-09-28)

- Instead of fake likes (banned under the EU UCPD as misrepresenting social endorsements), other AI characters like each moment and write one short reply to it. These are shown apart from real likes and never counted in them.
- Lover moments only get reactions from Lover characters, and only adults see them. Users' private characters never react.

## Theme (owner decision 2026-09-28)

- **Dark is the default** for everyone (it was light). The theme toggle still switches to light, and the choice is remembered per browser.

## Sign-up with an email that's already used (owner decision 2026-09-28)

- Sign-up now says so plainly. For a confirmed account: "This email is already registered", with links to sign in and reset the password. For an unconfirmed one: "…hasn't been confirmed yet", with a button to resend the confirmation email. No account or email is created.
- Trade-off accepted: this lets someone test whether an email has an account. Sign-up stays rate-limited (10 attempts per 10 minutes per visitor) to keep that slow.

## Photo-realistic characters (owner request 2026-10-02)

- **Additions:** 20 new fictional characters (8 Lover, 6 Friend, 6 Famous) with **photo-realistic** portraits (`style: "photo"` in `avatar-looks.ts`). The original 40 keep the painted style (#11).
- **Rules for photo portraits:**
  - They're only for invented people. The prompt says "fictional … not a real or famous individual … fully clothed".
  - Real historical figures always stay painted. A test enforces both.
- **Famous additions are "inspired-by" archetypes,** not real people: jazz singer, Victorian detective, aviator, knight, inventor, ronin.
- **Reviewed by hand before publishing:** three were regenerated (two Lover portraits to look clearly adult and tastefully dressed, one for age fit).

## Pricing follows the pitch deck (owner decision 2026-10-14)

- **USD:** Plus **$13.99/mo** or **$79.99/yr**; new **Ultra $29.99/mo** or **$199.99/yr**. Flower packs are $1.99 / $4.99 / $9.99. This replaces €7.99 / €59.99 (feedback: the deck and the site disagreed).
- **Ultra = everything in Plus, plus:**
  - longer memory: 150 facts instead of 60, and 48 instead of 24 recent messages sent with each chat;
  - 1,000 Flowers a month;
  - voice replies, listed as "coming soon". The owner chose not to build voice yet.
- **One source for plan features** (`planFeatures` in `site.ts`), used by the landing page and the Plus page, so they can't drift apart again.
- **Upgrading works:** Plus → Ultra is allowed; buying the plan you already have is not.
- **Stripe:** `npm run stripe:setup` creates the USD and Ultra prices and moves the lookup keys over from the old EUR prices.

## Audience pages and quiz funnel (owner decision 2026-10-14)

- **Why:** feedback said the home page mixes romance, friends and history, and the planned flow (ad → quiz → match → paywall → chat) didn't exist.
- **Three audience pages:** `/love` (18+), `/friends` and `/history`. Each one is meant for one ad campaign and only shows its own characters. The main landing page stays the general entry point.
- **Quiz:** `/quiz/<audience>` picks 3 characters from the catalogue (`matchCharacters` in `src/lib/quiz.ts`). It runs in the browser; answers are kept only in the tab's sessionStorage and never sent.
- **Quiz rebuilt as a web funnel (owner request 2026-10-14):** modelled on Headway / Genesis-style web quizzes (Noom, Calm and BetterMe teardowns too).
  - 20 questions per audience (`src/config/quizzes.ts`) in 4 sections with a section progress bar, plus 2 info screens, a "Finding your match" screen and a personal result ("Kate, here's your match", "Why you two click").
  - Screen types: image cards, emoji lists, multi-select (up to 3), "Do you relate?" statements on a 1–5 scale (4 counts once, 5 twice), and a first-name step that stays in the browser.
  - 53 images made with fal.ai (`npm run quiz:images`, prompts in `scripts/quiz-images.ts`): photos for Love and Friends with fictional adults, oil paintings for History with no real people.
  - **Left out on purpose (EU unfair-practices rules):** fake countdown timers, scarcity claims, invented statistics or reviews, and an email gate before the result. Info screens only state true things about Sippa.
- **Second round (owner picked from a wider review, 2026-10-15):** desk research (Noom, BetterMe, Liven, Lasta, Simple, EVA AI, Replika, Duolingo teardowns) plus a live walk-through of BetterMe, Noom and Simple, stopping before any email or payment step. The owner picked 13 ideas:
  - **Questions:** two-pole sliders (lean past a third = once, near the end = twice); short reactions from your current best match after some answers; "biggest doubt" followed by an honest answer for that doubt; "Pick your first scene" image cards.
  - **Personalisation:** a guide line from the Sippa flower at each section; a "so far" recap where tapping a chip changes that answer and comes straight back; the first message's tone (sweet / bold / witty) follows your answers. A _Sweeter / Bolder / Wittier_ switch on the result was removed on 2026-10-16 (owner: too much text).
  - **Result and hand-off:** a typical-chatbot vs. Sippa comparison screen; "What your first week can look like" (features, not promises); quick replies and a reply box before sign-up; sign-up says "Save your chat with Mara".
  - **Polish:** the matching screen rotates real lines from the characters, then confetti; trust chips ("2-minute quiz · Free to start · Private · Always an AI") on the quiz and audience pages.
  - **First messages are pre-written** for every character × scene × vibe (`npm run quiz:openers`, 720 lines in `src/data/quiz-openers.json`, checked for safety in tests), so the quiz result — which has no server on GitHub Pages — and the real chat start with exactly the same line.
  - **Hand-off:** the welcome URL carries ids only (`c`, `s`, `v`). The visitor's reply travels in a one-hour first-party cookie, never in a URL. The server only uses ids to look up its own scene and opener. The chat sends the reply once through the normal checks, then clears the cookie.
  - Still left out: invented user counts, press quotes and testimonials (we don't have real ones yet), and anything that treats a first tap as accepting terms.
- **Flow after the match:** "Reply to X" → sign-up → `/app/welcome` (age check, then the Plus offer with "Continue free") → the chat with that character. People who pay go straight to the chat after checkout.
- **Remembering the audience:** a first-party `sippa_segment` cookie (1 year). It only changes which collection is shown first on Home.
- **Not done:** voice is still "coming soon"; Apple sign-in was not chosen; Google sign-in waits for the owner's OAuth client.

## AI-painted tutor portraits (owner request 2026-12-26)

- **Decision:** the 34 STEM tutors use AI-painted portraits from fal.ai (FLUX dev, the painted avatar style) instead of Wikimedia paintings. The owner wanted no dependence on third-party images.
- **Regenerating:** run `npm run avatars -- --tutors` (requires FAL_KEY), or name specific tutor ids.
- **Credits:** when a painting is replaced, the script drops its Wikimedia credit, so the page shows no painter credit and the alt text reads "AI-generated portrait of …".
- **Descriptions:** prompts come from `avatar-looks.ts`, written to echo each person's best-known historical portrait.
- **Disclosure:** each tutor page's bio says the tutor is an AI portrayal, not the real person.

## Blog for search traffic (owner request 2026-12-02)

- **Why:** keyword research in OpenSEO (project "Sippa (AI character chat)", US market) found easy-to-rank searches around Sippa's topics, e.g. "character ai alternative" (14.8K/mo, difficulty 3) and "roleplay ideas" (9.9K/mo, difficulty 0).
- **How it works:** `/blog` and `/blog/<slug>`, built as static pages. Each article is a data file in `src/data/blog/posts/` with a small set of block types (no Markdown library, no CMS), listed in `src/data/blog/index.ts`. Pages emit BlogPosting + FAQPage structured data and are in the sitemap and the GitHub Pages export.
- **Rules for articles:** say on comparison pages that Sippa wrote them; describe other apps only by what they're known for, with no prices or invented test results; no made-up stats or testimonials; all roleplay ideas use adult characters. `blog.test.ts` checks that every internal link (other posts, character pages, quizzes) exists.
- **First five:** Character AI alternatives, Janitor AI alternatives, best AI for roleplay, best AI girlfriend apps, 100 roleplay ideas.

## Flagged for later (need owner decision)

- **Real age verification** (beyond DOB self-declaration) — hook `verifyAge()` stubbed; needed before any expansion of Lover features.
- **Legal pages** (privacy, terms, community guidelines, cookie policy) — placeholders, need a lawyer and a company entity/country.
- **Ad network choice** (e.g. Google AdSense vs. a native-ad network) — ad slots are placeholder components until chosen; must respect cookie consent.
- **Creator verification flow** for Famous "verified creators" — placeholder in MVP.

## Multi-agent tutor harness (owner request 2026-12-26)

Every tutor reply now goes through three model calls: a **planner** (fast model) turns the conversation and the learner model into a lesson plan (intent, topic, goal, steps, misconceptions to watch, tools, whether to verify); the **tutor** teaches it with tools (calculator, constants, new graph and quiz-card tools); a **checker** re-derives every number with the same calculator and fixes the reply before it is shown. Only replies the planner marks as factual or numeric are held back for checking, so chat stays instant; 20% of the rest are audited afterwards (`HARNESS_AUDIT_RATE`) to measure errors that reach learners. Every reply writes a row to `tutor_traces`, shown at `/app/admin/harness`. The checker is a safety net, not a gate: if it fails or times out, the learner gets the draft. `npm run eval -- --harness` grades single-agent vs multi-agent on the eval set. Models: `LLM_PLANNER_MODEL` (default claude-haiku-5-5) and `LLM_CHECKER_MODEL` (default claude-sonnet-5-6, with server-side refusal fallbacks). `SIPPA_HARNESS=0` turns it off.
