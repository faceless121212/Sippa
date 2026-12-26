"use client";

import Link from "next/link";
import { useState } from "react";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { MessageText } from "@/components/chat/MessageText";
import { buttonClass } from "@/components/ui/button";
import type { SubjectId } from "@/config/subjects";
import type { PublicItem } from "@/lib/placement/irt";
import type { EXAMS, Feedback, GOALS, PlacementResult } from "@/lib/placement/session";
import { saveQuizStart } from "@/lib/quiz-start";
import { cn } from "@/lib/utils";
import { newChat } from "../chats/actions";

type Goal = (typeof GOALS)[number];
type Exam = (typeof EXAMS)[number];
type Subject = { id: SubjectId; label: string; emoji: string; blurb: string };
type Tutor = { id: string; name: string; hook: string; avatarUrl: string | null };

const GOAL_OPTIONS: { goal: Goal; exam?: Exam; label: string }[] = [
  { goal: "exam", exam: "sat", label: "SAT" },
  { goal: "exam", exam: "ap", label: "AP exams" },
  { goal: "exam", exam: "gcse", label: "GCSE" },
  { goal: "exam", exam: "a-level", label: "A-level" },
  { goal: "course", exam: "university", label: "University course" },
  { goal: "curious", label: "Just curious" },
];

const LEVEL_LABEL = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" } as const;

type Answer = { id: string; choice: number };

/**
 * Onboarding: goal → subject → adaptive placement test (5–8 questions, scored on the server)
 * → result with strong/weak topics and a first lesson with the subject's tutor.
 */
export function PlacementFlow({
  subjects,
  tutors,
  teen,
}: {
  subjects: Subject[];
  tutors: Record<SubjectId, Tutor>;
  teen: boolean;
}) {
  const [goal, setGoal] = useState<(typeof GOAL_OPTIONS)[number] | null>(null);
  const [subject, setSubject] = useState<SubjectId | null>(null);
  const [phase, setPhase] = useState<"setup" | "test" | "result">("setup");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [item, setItem] = useState<PublicItem | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [pendingNext, setPendingNext] = useState<{ item: PublicItem | null; result: PlacementResult | null }>(
    {
      item: null,
      result: null,
    },
  );
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function step(next: Answer[]) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/placement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, goal: goal?.goal, exam: goal?.exam, answers: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      return data as
        | { done: false; item: PublicItem; last: Feedback | null }
        | { done: true; result: PlacementResult; last: Feedback | null };
    } catch (e) {
      setError((e as Error).message);
      return null;
    } finally {
      setBusy(false);
    }
  }

  async function start() {
    const s = await step([]);
    if (!s || s.done) return;
    setAnswers([]);
    setItem(s.item);
    setPhase("test");
  }

  /** Sends an answer; −1 is "I don't know". */
  async function submit(choice: number | null = picked) {
    if (choice === null || !item) return;
    const next = [...answers, { id: item.id, choice }];
    const s = await step(next);
    if (!s) return;
    setAnswers(next);
    setFeedback(s.last);
    setPendingNext(s.done ? { item: null, result: s.result } : { item: s.item, result: null });
  }

  function advance() {
    setFeedback(null);
    setPicked(null);
    if (pendingNext.result) {
      setResult(pendingNext.result);
      setPhase("result");
    } else setItem(pendingNext.item);
  }

  if (phase === "result" && result) {
    const tutor = tutors[result.subject];
    return (
      <div>
        <p className="text-muted text-xs font-bold tracking-[0.08em] uppercase">Your placement</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
          {LEVEL_LABEL[result.level]} in {subjects.find((s) => s.id === result.subject)?.label}
        </h1>
        <p className="text-muted mt-2">
          {result.score.correct} of {result.score.asked} right. Your tutors will pitch lessons at this level
          and adjust as you go.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <TopicList
            title="Strong"
            tone="good"
            topics={result.strong}
            empty="We'll find your strengths as you practise."
          />
          <TopicList
            title="To work on"
            tone="work"
            topics={result.weak}
            empty="Nothing missed — let's push further."
          />
        </div>
        <div className="border-border bg-surface mt-6 flex gap-4 rounded-2xl border p-4">
          <div className="aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-xl">
            <CharacterAvatar id={tutor.id} name={tutor.name} src={tutor.avatarUrl} sizes="80px" />
          </div>
          <div className="min-w-0">
            <p className="font-bold">Your first lesson: {result.focus}</p>
            <p className="text-muted text-sm">
              with {tutor.name} · {tutor.hook}
            </p>
            <form
              action={newChat}
              onSubmit={() => saveQuizStart({ c: tutor.id, r: result.lessonPrompt })}
              className="mt-3"
            >
              <input type="hidden" name="character_id" value={tutor.id} />
              <button type="submit" className={buttonClass({ size: "lg" })}>
                Start your first lesson
              </button>
            </form>
          </div>
        </div>
        <p className="mt-4 text-center text-sm">
          <Link href="/app/explore" className="text-muted hover:text-text underline underline-offset-2">
            Or browse all tutors
          </Link>
        </p>
      </div>
    );
  }

  if (phase === "test" && item) {
    const n = answers.length + (feedback ? 0 : 1);
    return (
      <div>
        <div className="flex items-center justify-between">
          <p className="text-muted text-xs font-bold tracking-[0.08em] uppercase">
            Question {n} · up to 8 · {item.topic}
          </p>
          <Link href="/app/explore" className="text-muted hover:text-text text-sm">
            Skip
          </Link>
        </div>
        <div className="bg-surface-2 mt-3 h-1.5 overflow-hidden rounded-full" aria-hidden="true">
          <div className="bg-primary h-full transition-all" style={{ width: `${(n / 8) * 100}%` }} />
        </div>
        <div className="mt-6 text-lg font-semibold whitespace-pre-wrap">
          <MessageText text={item.stem} />
        </div>
        <ul className="mt-4 space-y-2" role="radiogroup" aria-label="Answers">
          {item.options.map((o, i) => {
            const right = feedback && i === feedback.answer;
            const wrong = feedback && picked === i && !feedback.correct;
            return (
              <li key={i}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={picked === i}
                  disabled={Boolean(feedback) || busy}
                  onClick={() => setPicked(i)}
                  className={cn(
                    "border-border w-full rounded-xl border px-4 py-3 text-left text-[15px] transition-colors",
                    !feedback && "hover:bg-surface",
                    picked === i && !feedback && "border-text",
                    right && "border-green-600 bg-green-600/10",
                    wrong && "border-red-600 bg-red-600/10",
                  )}
                >
                  <span className="mr-2 font-bold">{String.fromCharCode(65 + i)}.</span>
                  <MessageText text={o} />
                </button>
              </li>
            );
          })}
        </ul>
        {feedback && (
          <p role="status" className="mt-3 text-sm font-semibold">
            {feedback.correct
              ? "Correct!"
              : `Not quite: the answer is ${String.fromCharCode(65 + feedback.answer)}.`}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-3 text-sm text-red-600">
            {error}
          </p>
        )}
        <div className="mt-5 flex gap-2">
          {feedback ? (
            <button
              type="button"
              onClick={advance}
              className={buttonClass({ size: "lg", className: "w-full" })}
            >
              {pendingNext.result ? "See my results" : "Next question"}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => submit()}
                disabled={picked === null || busy}
                className={buttonClass({ size: "lg", className: "flex-1" })}
              >
                {busy ? "Checking…" : "Check answer"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPicked(null);
                  void submit(-1);
                }}
                disabled={busy}
                className={buttonClass({ variant: "secondary", size: "lg" })}
              >
                I don&apos;t know
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="text-muted text-xs font-bold tracking-[0.08em] uppercase">Welcome to Sippa</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
        Let&apos;s find your level
      </h1>
      <p className="text-muted mt-2">
        Two quick choices, then 5–8 questions that adapt to you. About two minutes.
      </p>
      {teen && (
        <p className="border-border bg-surface mt-4 rounded-xl border p-3 text-sm">
          You&apos;re under 18, so please make sure a parent or guardian knows you&apos;re using Sippa. Your
          account only shows Sippa&apos;s own tutors.
        </p>
      )}

      <fieldset className="mt-6">
        <legend className="font-bold">What are you studying for?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {GOAL_OPTIONS.map((g) => (
            <button
              key={g.label}
              type="button"
              aria-pressed={goal?.label === g.label}
              onClick={() => setGoal(g)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold",
                goal?.label === g.label ? "border-text bg-text text-bg" : "border-border hover:bg-surface",
              )}
            >
              {g.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="font-bold">Which subject first?</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {subjects.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={subject === s.id}
              onClick={() => setSubject(s.id)}
              className={cn(
                "rounded-xl border p-3 text-left",
                subject === s.id ? "border-text bg-surface" : "border-border hover:bg-surface",
              )}
            >
              <span className="font-bold">
                {s.emoji} {s.label}
              </span>
              <span className="text-muted block text-sm">{s.blurb}</span>
            </button>
          ))}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={start}
        disabled={!goal || !subject || busy}
        className={buttonClass({ size: "lg", className: "mt-6 w-full" })}
      >
        {busy ? "Loading…" : "Start the placement test"}
      </button>
      <p className="mt-3 text-center text-sm">
        <Link href="/app/explore" className="text-muted hover:text-text underline underline-offset-2">
          Skip for now and browse tutors
        </Link>
      </p>
    </div>
  );
}

function TopicList({
  title,
  topics,
  empty,
  tone,
}: {
  title: string;
  topics: string[];
  empty: string;
  tone: "good" | "work";
}) {
  return (
    <div className="border-border rounded-xl border p-4">
      <p className={cn("text-sm font-bold", tone === "good" ? "text-green-700" : "text-red-600")}>{title}</p>
      {topics.length ? (
        <ul className="mt-1 text-sm">
          {topics.map((t) => (
            <li key={t} className="capitalize">
              {t}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted mt-1 text-sm">{empty}</p>
      )}
    </div>
  );
}
