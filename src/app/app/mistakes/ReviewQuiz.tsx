"use client";

import { useState, useTransition } from "react";
import { MessageText } from "@/components/chat/MessageText";
import { buttonClass } from "@/components/ui/button";
import type { ReviewItem } from "@/lib/tutor/mistakes-review-core";
import { cn } from "@/lib/utils";
import { answerReview, startReview } from "./actions";

/** "Review now": up to three due mistakes, one at a time, each rescheduled as it's answered. */
export function ReviewQuiz({ due }: { due: number }) {
  const [items, setItems] = useState<ReviewItem[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const begin = () =>
    start(async () => {
      setError(null);
      try {
        const list = await startReview();
        setItems(list);
        setIndex(0);
        setScore(0);
        setPicked(null);
        setRevealed(false);
      } catch {
        setError("Couldn't start the review. Try again.");
      }
    });

  const record = (item: ReviewItem, correct: boolean) => {
    if (correct) setScore((s) => s + 1);
    answerReview(item.mistakeId, correct).catch(() => {});
  };
  const next = () => {
    setIndex((i) => i + 1);
    setPicked(null);
    setRevealed(false);
  };

  if (!items)
    return (
      <div className="border-border rounded-2xl border p-5">
        <p className="font-bold">
          {due > 0 ? `${due} mistake${due === 1 ? "" : "s"} due for review` : "Nothing due right now"}
        </p>
        <p className="text-muted mt-1 text-sm">
          {due > 0
            ? "A quick quiz with fresh questions on what you got wrong. Three right in a row and it's off the list."
            : "Mistakes come back here a day after you make them, then less and less often as you get them right."}
        </p>
        {due > 0 && (
          <button
            type="button"
            onClick={begin}
            disabled={loading}
            className={buttonClass({ className: "mt-4" })}
          >
            {loading ? "Writing your questions…" : "Review now"}
          </button>
        )}
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </div>
    );

  if (index >= items.length)
    return (
      <div className="border-border rounded-2xl border p-5" role="status">
        <p className="text-xl font-extrabold">
          {score} of {items.length} right
        </p>
        <p className="text-muted mt-1 text-sm">
          {score === items.length
            ? "Nice. These come back later to make sure they stick."
            : "The ones you missed come back tomorrow."}
        </p>
        <button
          type="button"
          onClick={() => location.reload()}
          className={buttonClass({ className: "mt-4" })}
        >
          Done
        </button>
      </div>
    );

  const item = items[index];
  return (
    <div className="border-border rounded-2xl border p-5">
      <p className="text-muted text-xs font-bold tracking-wide uppercase">
        Question {index + 1} of {items.length} · {item.topic}
      </p>
      <div className="mt-2 text-[15px] font-semibold">
        <MessageText text={item.question} />
      </div>
      {item.mode === "mcq" ? (
        <>
          <ul className="mt-3 space-y-1.5">
            {item.options.map((o, i) => {
              const right = i === item.answerIndex;
              const answered = picked !== null;
              return (
                <li key={i}>
                  <button
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setPicked(i);
                      record(item, right);
                    }}
                    className={cn(
                      "border-border w-full rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                      !answered && "hover:bg-surface-2",
                      answered && right && "border-green-600 bg-green-600/10",
                      answered && picked === i && !right && "border-red-600 bg-red-600/10",
                    )}
                  >
                    <span className="mr-2 font-bold">{String.fromCharCode(65 + i)}.</span>
                    <MessageText text={o} />
                  </button>
                </li>
              );
            })}
          </ul>
          {picked !== null && (
            <div className="mt-3 text-sm" role="status">
              <p className="font-bold">{picked === item.answerIndex ? "Correct!" : "Not quite."}</p>
              <MessageText text={item.explanation} />
              <button type="button" onClick={next} className={buttonClass({ size: "sm", className: "mt-3" })}>
                Next
              </button>
            </div>
          )}
        </>
      ) : !revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={buttonClass({ variant: "secondary", size: "sm", className: "mt-3" })}
        >
          Work it out, then show the answer
        </button>
      ) : (
        <div className="mt-3 text-sm">
          {item.wrong && (
            <p className="text-muted">
              Last time you said: <MessageText text={item.wrong} />
            </p>
          )}
          <div className="mt-1">
            <span className="font-bold">Right: </span>
            <MessageText text={item.correct} />
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                record(item, true);
                next();
              }}
              className={buttonClass({ size: "sm" })}
            >
              I got it
            </button>
            <button
              type="button"
              onClick={() => {
                record(item, false);
                next();
              }}
              className={buttonClass({ variant: "secondary", size: "sm" })}
            >
              I didn&apos;t
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
