# Tutor AI: tools, learner model and evals

Sippa's tutors are historical scientists (Euler, Newton, Curie, Turing, …) who teach maths, physics, chemistry and computer science. Three pieces keep them accurate and personal.

```
learner message
   │
   ▼
system prompt = safety rules + tutor sheet (+ tool guidance)      ◄── learner model: weak topics,
              + memories + summary + learner notes                     recent mistakes (any tutor)
   │
   ▼
Claude ──tool_use──► calculate (mathjs) / lookup_constant (CODATA, IUPAC)
   ▲                         │
   └──────tool_result────────┘      up to 3 rounds, then it must answer
   │
   ▼
reply streamed to the chat (with a "Checked with a tool" line)
   │
   └─► after the reply: fast model reads the exchange → topic, signal, mistake
                          → mastery update → learner_topics (shared by all tutors)
```

## 1. Tools: the tutor checks itself before it answers

`src/lib/tutor/tools.ts`, loop in `src/lib/llm.ts` (`streamChat`).

- `calculate`: arithmetic, units (`9.81 m/s^2 * 3 s to km/h`), matrices, `simplify` and `derivative`. It runs mathjs in a locked-down instance: `import`, `createUnit`, `evaluate`, `parse` and large-matrix builders are disabled, and input is capped at 300 characters.
- `lookup_constant`: CODATA 2018 constants and element data (atomic weight, electronegativity, group, period).
- It's a manual agent loop: stream a round; on `tool_use`, run every requested tool, return all results in one message and stream the next round. Tools only run on a clean `tool_use` stop. After 3 rounds `tool_choice: none` forces an answer. Tool errors go back to the model as `is_error` results, so a bad call doesn't break the reply.
- Without an API key the demo provider still calls the real calculator for arithmetic in the message, so the UI can be tried offline.

## 2. Learner model: every tutor knows what you find hard

`src/lib/tutor/learner-model.ts` (pure, unit tested), `src/lib/tutor/learner.ts` (live), table `learner_topics` (migration `0015`).

- After each tutoring reply, the fast model reads the exchange (in `after()`, so the chat never waits). It returns up to 3 `{subject, topic, signal, mistake}` observations as structured output.
- Mastery starts at 50 and moves by struggled −10, progressing +10, mastered +25, clamped to 0–100. The last 3 distinct mistakes are kept.
- The model is per learner, not per tutor: a mistake made with Newton changes how Euler pitches the next problem. The weakest topics and their mistakes go into the volatile part of the system prompt; the cached part stays stable.
- Learners see it at **/app/progress** and can reset it.

## 3. Evals: measure it instead of guessing

`scripts/eval.ts`, dataset `evals/tutor-cases.json`, scoring `src/lib/eval/`.

- 32 cases, 8 per subject, in four types: **direct** (give the right answer), **guide** (the learner asked to be guided: don't give it away), **misconception** (correct a wrong belief), **check** (find the error in their work).
- Each case runs through the exact production path: same system prompt, model and tool loop, starting from the tutor's real greeting.
- A judge model grades each reply with structured output: `correct`, `pedagogy` (the rule for that case type), `in_character`, with reasoning. **Pass = correct AND good teaching.**
- Output: `evals/results/report.html` (tables by subject and case type, every reply with the grader's reasoning), a JSON run file, and a diff against the previous run (deltas, regressions, fixes).

```bash
npm run eval -- --dry-run          # check the dataset (no API calls)
npm run eval                       # tools on, as shipped
npm run eval -- --ab               # tools on vs off: what do the tools add?
npm run eval -- --subject physics --limit 4
npm run eval -- --min 0.85         # exit 1 below an 85% pass rate (for CI)
```

It needs `ANTHROPIC_API_KEY` in the shell or `.env.local`, as the app does. `LLM_CHAT_MODEL` picks the tutor model (the app default otherwise). `EVAL_JUDGE_MODEL` picks the judge (default `claude-opus-5-6`, which needs 30-day data retention on your Anthropic org; set it to another model if yours has zero data retention). A full `--ab` run is 64 tutor replies plus 64 judge calls.
