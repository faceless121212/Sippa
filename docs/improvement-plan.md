# Sippa improvement plan + advanced AI tactics (2026-12-26)

## Sources and limits

- **AppKittie** (appkittie.com): public pages cover only about 14 famous apps (Duolingo, Quizlet and others). Praktika's page (and every app-ID or bundle-ID URL I tried) returns "App Not Found" without a signed-in Pro account. So **nothing below comes from AppKittie**: no revenue or download estimate, paywall screens or ad library.
- **OpenAI case study, "Inside Praktika's conversational approach to language learning"** (22 Jan 2026), https://openai.com/index/praktika/. Covers their architecture and results.
- **Praktika App Store listing** (id1624701477), https://apps.apple.com/us/app/praktika-ai-language-tutor/id1624701477. Rated 4.74 from 174,926 ratings; version 4.50, 22 Dec 2026.
- **EU-Startups**, https://www.eu-startups.com/2024/05/london-based-praktika-raises-e29-9-million-to-personalise-language-learning-with-ai-powered-avatar-tutors/. €29.9M Series A (May 2024, Blossom Capital), about 1.2M monthly active users at the time.
- **Unverified:** the ~$20M ARR (2024) and ~$8/month annual pricing come from a secondary research summary.

## What Praktika does (verified)

- **Three agents** (OpenAI case study):
  - Lesson Agent (GPT‑5.2) teaches.
  - Student Progress Agent (GPT‑5 mini, runs in the background) tracks fluency, accuracy, vocabulary and recurring mistakes.
  - Learning Planning Agent (GPT‑5 Pro) decides what to learn next and in what order. GPT‑5.2 Pro does the "supervisory reasoning".
- **Shared memory, retrieved after the learner speaks:** all agents share a persistent memory of goals, preferences and past mistakes. It is fetched *after* the learner speaks, not preloaded, so the tutor reacts to the mistake just made.
- **Results they cite:** +24% Day‑1 retention after long-term memory, and 2× revenue in a few months after the multi-agent system.
- **Model choice by product metrics:** they pick models with internal evals on onboarding completion, D1 retention and trial-to-paid conversion, not only on answer quality.
- **Speech:** a transcription model that copes with fragmented, accented, non-native speech; voice-first lessons.
- **"Learn from your own content"** (store copy): upload photos, PDFs, videos or voice notes and turn them into a lesson; snap your surroundings; upload a CV to rehearse interviews.
- **Product details** (store copy):
  - Tutors with distinct personalities and accents.
  - Explanations in the learner's native language.
  - 1,000+ goal-based lessons, including exam prep (IELTS, TOEFL).
  - Role-play situations.
  - Speaking metrics, streaks and challenges.
  - "Quick 5‑minute chats".
  - Difficulty feedback leading to study guidance.
  - Tutor speaking-speed control.
  - Pronunciation errors explained, with a retry.
  - B2B plans.
- **Onboarding:** "Pick a language and your goal → choose a tutor and a topic → start talking".

## (a) What to copy, mapped to Sippa

| Praktika | Sippa equivalent | Status |
|---|---|---|
| Lesson / Progress / Planning agents | planner → tutor → checker (`src/lib/tutor/harness.ts`) and the learner model (`learner.ts`) | Per-reply version is built. **Missing:** a long-horizon planning agent (a weekly path toward a goal). |
| Shared memory retrieved after the learner speaks | `memories` + `learner_topics`, loaded before every reply | Retrieval isn't targeted. Retrieve the topic rows and mistakes for *this* message's topic (from the planner) instead of the top 40. |
| Onboarding: goal → tutor → topic | `/app/welcome` still comes from the old quiz funnel and requires 18+ (`requireAdult`) | **Rebuild:** pick an exam or goal (SAT, GCSE, AP Physics…), take a 5-question placement test, get a tutor and a first lesson. |
| Learn from your own content | none | Photo of homework, a worksheet PDF or lecture notes becomes a lesson and quiz (vision + checker). |
| Exam prep tracks (IELTS, TOEFL) | 112 guides + formula-sheet plan | Exam tracks (SAT Math, AP Physics 1, GCSE Physics…) tied to the formula-sheet PDFs. |
| Voice-first, accent per tutor | text only | Voice mode: talk to Feynman. |
| Streaks + challenges + speaking metrics | check-in streak, Progress page | Weekly challenge, mastery graph and "mistakes fixed" count. |
| Difficulty feedback → guidance; tutor speed control | none | "Too easy / too hard" buttons feed the planner's level. |
| Quick 5-minute sessions | open-ended chat | A "Daily 5": one planned micro-lesson a day. |
| Model choice by D1 retention and conversion | `npm run eval` checks correctness and pedagogy only | Add product metrics to traces (session length, return next day, by model or variant). |

## Weaknesses found in the codebase

- **Onboarding and activation**
  - The 18+ gate (`requireAdult`) blocks the core STEM audience (13–18). It's a legacy of the roleplay product and the single biggest growth blocker.
  - `/app/welcome` assumes the old character quiz; there's no goal, level or exam capture.
  - The first session is a blank chat: no "first win" in under 60 seconds.
- **Retention**
  - Nothing pulls the learner back with *learning* value. There's no spaced review, no daily lesson, and push and email don't reference weak topics.
  - Moments is content, not practice.
- **Monetisation**
  - `planFeatures` still sells "3 free character creations". The plans should sell outcomes: unlimited verified tutoring, exam tracks, photo solving, voice.
  - There's no trial, and no annual plan is surfaced.
  - The credit packs are a leftover of gifts.
- **AI quality**
  - The checker covers numeric replies only.
  - There's no hint ladder or answer-leak guard for homework; the planner only says "plan hints".
  - The learner model updates from a single exchange with no decay; mastery never falls when a topic goes unpractised.
  - Graph and quiz cards aren't saved, so they vanish on reload.
  - No vision input.
- **Speed and cost**
  - Verified replies add a planner (~1s) plus checker (~3–8s) wait.
  - Nothing tracks cost per reply, and the planner prompt and tool definitions aren't cached.
- **SEO**
  - 112 guides, but no programmatic exam or formula pages yet (plan in `formula-sheets-plan.md`).
  - Tutor pages are only in the sitemap after the 1-hour revalidate.
  - No internal links from guides into a "practise this with a tutor" deep link that pre-fills a planned lesson.

## (b) Top 15 improvements, ranked

| # | Improvement | Impact | Effort | Why |
|---:|---|---|---|---|
| 1 | Drop the 18+ gate for tutoring: 13+ with a teen-safe mode and parental notice where required | Very high | M | The core audience is students; today they bounce at signup. |
| 2 | New onboarding: goal or exam → 5-question adaptive placement → tutor + first planned lesson | Very high | M | Praktika's flow; a first win inside a minute. |
| 3 | Daily 5: one planner-generated micro-lesson per day on the weakest topic, plus a streak | High | M | A learning-value reason to return, which drives D1/D7. |
| 4 | Photo-of-homework → hint ladder (vision + checker) | High | M | Top student use case; strong differentiator with verification. |
| 5 | Spaced repetition on `learner_topics` (due dates, decay) feeding Daily 5 and nudges | High | S | The model already exists; it just needs time. |
| 6 | Exam tracks + formula-sheet PDFs (first 6 from the plan) | High | M | About 92k searches/mo, and each one is a natural paywall item. |
| 7 | Re-pitch plans on outcomes; 7-day trial; annual plan | High | S | Current copy sells "character creations". |
| 8 | Persist graph and quiz cards (a `message_cards` table or a JSON column) | Med | S | Cards vanish on reload today. |
| 9 | Targeted memory retrieval: the planner names a topic → fetch that topic's mistakes and history | Med | S | Praktika's "retrieve after speaking" timing. |
| 10 | Hint ladder + answer-leak guard in the checker for homework intents | Med | S | Pedagogy, a safety story schools can trust, and a good Alta talking point. |
| 11 | Cost and latency per reply in traces; prompt caching on planner and checker | Med | S | Unit economics on the dashboard. |
| 12 | Voice mode (push-to-talk STT → tutor → TTS in the tutor's voice) | Med | L | Praktika's core; for STEM, a "nice to have". |
| 13 | "Too easy / too hard" feedback on replies → planner level | Med | S | Cheap adaptivity signal. |
| 14 | Guides → "practise this" deep link that opens a tutor with a planned lesson on that topic | Med | S | Turns SEO traffic into activation. |
| 15 | Weekly progress email: mastery deltas, mistakes fixed, next goal | Med | S | Retention for learners and parents. |

## (c) Advanced AI tactics that would impress a technical reviewer

1. **Adaptive placement test with IRT.** Store items with 2PL parameters (difficulty, discrimination) per topic. After each answer, update the ability estimate θ (maximum-likelihood or EAP on a grid) and pick the next item by maximum Fisher information. Stop when SE(θ) < 0.4 or after 8 items, and seed `learner_topics.mastery` from θ. Pure TypeScript, no model call, and the items are checker-verified.
2. **Spaced repetition driven by the learner model.** Run FSRS/SM-2 on `learner_topics`: each observation updates stability and due date, and mastery decays as `m·e^(−t/S)`. The planner gets "due for review: X" and Daily 5 picks the most overdue weak topic. Measure recall on revisits in the traces.
3. **Socratic hint ladder with answer-leak guard.** For homework, the planner emits `ladder_step` (0 = nudge … 3 = worked step). The checker gets a second rubric, "does the draft reveal the final answer above this step?", and revises if so. The step advances only when the learner attempts. Log leaks caught per 100 homework replies.
4. **Photo-of-homework with verification.** A Claude vision call extracts the problem as LaTeX plus the student's working (structured output). The checker re-derives with `calculate`, and the tutor points to the first wrong line of *their* working instead of re-solving it.
5. **A long-horizon planning agent (Praktika's third agent).** Once a day per active learner, a batch job (Message Batches API, 50% cheaper) turns goal + exam date + `learner_topics` into a 7-day path, stored as `learning_plans`. The per-reply planner reads today's step.
6. **Eval-gated CI.** Run `npm run eval -- --harness --min 0.85` on PRs that touch `src/lib/tutor` or the prompts, with LLM-judge plus deterministic checks (numeric answers checked with mathjs). Fail the build on regressions, and post deltas against `latest.json`.
7. **Self-critique flywheel.** Every `audit_flagged` or `revised` trace becomes a candidate eval case (prompt + reference from the checker's issue). An admin clicks "promote to eval", so the eval set grows from real failures.
8. **Cost and latency engineering.** Add `cache_control` to the static planner and checker prompts and tool definitions, and log `usage` (input, cached, output tokens) per stage into `tutor_traces`. Show cost per reply and per active learner on the dashboard, and route chat intents to skip the planner with a cheap regex router.
9. **Speculative verification.** Stream the draft to the learner immediately, run the checker in parallel, and if it revises, swap the message with an inline "corrected ✓" diff. Waits drop to tutor-only for the roughly 90% of replies that pass.
10. **Voice tutor.** Push-to-talk → a speech-to-text API → the same harness → streamed TTS with a per-tutor voice. Ask the planner to keep spoken replies short, and route formulas to the screen. This is Praktika's core modality.

## (d) Build these three first for the Alta case

1. **Adaptive placement (IRT) + long-horizon planning agent.** This completes the Praktika-style three-agent architecture (teach / track / plan) with real psychometrics, not just prompts, and it fixes onboarding at the same time.
2. **Photo-of-homework with hint ladder + answer-leak guard, verified by the checker.** It's the most visible demo, it shows tool-using verification and pedagogy guardrails, and it maps to the #1 student job.
3. **Eval-gated CI + self-critique flywheel + cost per reply on the harness dashboard.** It shows the system is measured and improves from production traces. That's the engineering-maturity story reviewers look for, and most of the plumbing (traces, eval, dashboard) already exists.
