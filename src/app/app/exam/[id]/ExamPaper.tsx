"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { MessageText } from "@/components/chat/MessageText";
import { buttonClass } from "@/components/ui/button";
import type { Answer, Answers, ClientQuestion } from "@/lib/exam/paper";
import { cn } from "@/lib/utils";
import { submitExam } from "../actions";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * The timed paper: one question per screen, a question map with flags, answers kept in
 * localStorage (a reload doesn't lose them), and auto-submit when the clock hits zero.
 * Answers and mark schemes never reach this component; it gets the stripped paper only.
 */
export function ExamPaper({
  attemptId,
  examLabel,
  questions,
  deadline,
}: {
  attemptId: string;
  examLabel: string;
  questions: ClientQuestion[];
  /** Epoch ms when time runs out. */
  deadline: number;
}) {
  const router = useRouter();
  const storeKey = `sippa_exam_${attemptId}`;
  const [answers, setAnswers] = useState<Answers>({});
  const [flags, setFlags] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [left, setLeft] = useState(() => Math.max(0, Math.round((deadline - Date.now()) / 1000)));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const submitted = useRef(false);
  const latest = useRef(answers);
  latest.current = answers;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey) ?? "null");
      if (saved?.answers) setAnswers(saved.answers);
      if (Array.isArray(saved?.flags)) setFlags(saved.flags);
    } catch {
      /* nothing saved */
    }
  }, [storeKey]);

  useEffect(() => {
    try {
      localStorage.setItem(storeKey, JSON.stringify({ answers, flags }));
    } catch {
      /* storage full or blocked: answers still live in memory */
    }
  }, [answers, flags, storeKey]);

  const submit = useCallback(async () => {
    if (submitted.current) return;
    submitted.current = true;
    setSubmitting(true);
    setError(null);
    const res = await submitExam(attemptId, latest.current);
    if (res.ok) {
      try {
        localStorage.removeItem(storeKey);
      } catch {
        /* ignore */
      }
      router.refresh();
    } else {
      submitted.current = false;
      setSubmitting(false);
      setError(res.error);
    }
  }, [attemptId, router, storeKey]);

  useEffect(() => {
    const t = setInterval(() => {
      const s = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) {
        clearInterval(t);
        void submit();
      }
    }, 1000);
    return () => clearInterval(t);
  }, [deadline, submit]);

  const q = questions[index];
  const set = (id: string, a: Answer) => setAnswers((prev) => ({ ...prev, [id]: a }));
  const answered = (c: ClientQuestion) => {
    const a = answers[c.id];
    return Boolean(a && (a.dontKnow || a.choice !== undefined || (a.text ?? "").trim()));
  };
  const unanswered = questions.filter((c) => !answered(c)).length;
  const flagged = flags.includes(q.id);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 md:py-8">
      <div className="bg-bg/95 border-border sticky top-0 z-10 -mx-4 flex items-center justify-between gap-3 border-b px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="min-w-0">
          <p className="truncate font-extrabold">{examLabel} practice paper</p>
          <p className="text-muted text-xs">
            Question {index + 1} of {questions.length}
          </p>
        </div>
        <p
          role="timer"
          aria-live={left <= 60 ? "assertive" : "off"}
          className={cn(
            "rounded-lg px-3 py-1 font-mono text-lg font-bold tabular-nums",
            left <= 60 ? "bg-red-500/15 text-red-500" : left <= 300 ? "bg-primary/20" : "bg-surface",
          )}
        >
          {fmt(left)}
        </p>
      </div>

      <nav aria-label="Questions" className="mt-4">
        <ol className="flex flex-wrap gap-2">
          {questions.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-current={i === index ? "step" : undefined}
                aria-label={`Question ${i + 1}${answered(c) ? ", answered" : ""}${flags.includes(c.id) ? ", flagged" : ""}`}
                className={cn(
                  "relative h-9 w-9 rounded-lg border text-sm font-bold",
                  i === index ? "border-text" : "border-border",
                  answered(c) ? "bg-primary text-on-primary" : "bg-surface",
                )}
              >
                {i + 1}
                {flags.includes(c.id) && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-orange-400"
                  />
                )}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <section
        aria-labelledby="q-title"
        className="border-border bg-surface mt-5 rounded-2xl border p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="q-title" className="text-muted text-xs font-bold tracking-[0.08em] uppercase">
            {q.topic} · {q.marks} mark{q.marks === 1 ? "" : "s"}
          </h2>
          <button
            type="button"
            onClick={() => setFlags((f) => (flagged ? f.filter((x) => x !== q.id) : [...f, q.id]))}
            aria-pressed={flagged}
            className="text-muted text-xs font-semibold hover:underline"
          >
            {flagged ? "★ Flagged" : "☆ Flag for review"}
          </button>
        </div>
        <div className="mt-3 text-lg leading-relaxed">
          <MessageText text={q.stem} dim={false} />
        </div>

        {q.kind === "mcq" && q.choices && (
          <ul className="mt-5 space-y-2" role="radiogroup" aria-labelledby="q-title">
            {q.choices.map((c, i) => {
              const on = answers[q.id]?.choice === i;
              return (
                <li key={i}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => set(q.id, { choice: i })}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors",
                      on ? "border-primary bg-primary/10" : "border-border hover:border-text",
                    )}
                  >
                    <span className="border-border flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold">
                      {"ABCD"[i]}
                    </span>
                    <span>
                      <MessageText text={c} dim={false} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {q.kind === "numeric" && (
          <label className="mt-5 block">
            <span className="text-sm font-semibold">Your answer{q.unit ? ` (${q.unit})` : ""}</span>
            <input
              inputMode="decimal"
              autoComplete="off"
              value={answers[q.id]?.dontKnow ? "" : (answers[q.id]?.text ?? "")}
              onChange={(e) => set(q.id, { text: e.target.value.slice(0, 80) })}
              placeholder="e.g. 20.4 or 3.3e-19"
              className="border-border bg-bg mt-1 w-full max-w-xs rounded-lg border px-3 py-2 text-lg"
            />
          </label>
        )}

        {q.kind === "written" && (
          <label className="mt-5 block">
            <span className="text-sm font-semibold">Your answer</span>
            <textarea
              rows={5}
              value={answers[q.id]?.dontKnow ? "" : (answers[q.id]?.text ?? "")}
              onChange={(e) => set(q.id, { text: e.target.value.slice(0, 2000) })}
              placeholder="Write it as you would in the exam. Each key point earns a mark."
              className="border-border bg-bg mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>
        )}

        <button
          type="button"
          onClick={() => set(q.id, { dontKnow: true })}
          className={cn(
            "mt-3 text-sm font-semibold hover:underline",
            answers[q.id]?.dontKnow ? "text-text" : "text-muted",
          )}
        >
          {answers[q.id]?.dontKnow ? "✓ Marked as “I don't know”" : "I don't know"}
        </button>
      </section>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => i - 1)}
            className={buttonClass({ variant: "secondary", size: "sm" })}
          >
            Back
          </button>
          {index < questions.length - 1 && (
            <button
              type="button"
              onClick={() => setIndex((i) => i + 1)}
              className={buttonClass({ size: "sm" })}
            >
              Next
            </button>
          )}
        </div>
        {confirming && unanswered > 0 && !submitting ? (
          <div className="flex items-center gap-2 text-sm">
            <span>{unanswered} unanswered. Submit anyway?</span>
            <button type="button" onClick={() => void submit()} className={buttonClass({ size: "sm" })}>
              Submit
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className={buttonClass({ variant: "ghost", size: "sm" })}
            >
              Keep going
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={submitting}
            onClick={() => (unanswered > 0 ? setConfirming(true) : void submit())}
            className={buttonClass({
              variant: index === questions.length - 1 ? "primary" : "secondary",
              size: "sm",
            })}
          >
            {submitting ? "Marking your paper…" : "Finish and mark"}
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm font-semibold text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
