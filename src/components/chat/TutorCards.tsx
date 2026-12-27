"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import type { PlotData, QuizData, StepsData } from "@/lib/tutor/tools";
import type { HarnessStage } from "@/lib/tutor/harness-core";
import { cn } from "@/lib/utils";
import { MessageText } from "./MessageText";
import { WhiteboardCard } from "./WhiteboardCard";

export type TutorCard = PlotData | QuizData | StepsData;

/** What the multi-agent tutor is doing while the reply is held back. */
export const STAGE_LABEL: Record<HarnessStage, string> = {
  reading: "Reading your photo…",
  planning: "Planning the lesson…",
  teaching: "Working it out…",
  checking: "Double-checking the maths…",
  done: "",
};

export function TutorCards({ cards, onAsk }: { cards: TutorCard[]; onAsk?: (text: string) => void }) {
  return (
    <div className="mt-2 space-y-2">
      {cards.map((c, i) =>
        c.kind === "steps" ? (
          <WhiteboardCard key={i} steps={c} onAsk={onAsk} />
        ) : c.kind === "plot" ? (
          <PlotCard key={i} plot={c} />
        ) : (
          <QuizCard key={i} quiz={c} />
        ),
      )}
    </div>
  );
}

const W = 320;
const H = 200;
const PAD = 28;

/** A small SVG line graph of the points the plot tool sampled; gaps where f(x) is undefined. */
export function PlotCard({ plot }: { plot: PlotData }) {
  const pts = plot.points;
  const ys = pts.map((p) => p[1]).filter((y): y is number => y !== null);
  const x0 = pts[0][0];
  const x1 = pts.at(-1)![0];
  let y0 = Math.min(...ys);
  let y1 = Math.max(...ys);
  if (y1 - y0 < 1e-9) [y0, y1] = [y0 - 1, y1 + 1];
  const sx = (x: number) => PAD + ((x - x0) / (x1 - x0)) * (W - 2 * PAD);
  const sy = (y: number) => H - PAD - ((y - y0) / (y1 - y0)) * (H - 2 * PAD);

  // Break the line at undefined points and at huge jumps (asymptotes).
  const segments: string[] = [];
  let cur: string[] = [];
  let prev: number | null = null;
  for (const [x, y] of pts) {
    const jump = prev !== null && y !== null && Math.abs(y - prev) > (y1 - y0) * 0.6;
    if (y === null || jump) {
      if (cur.length > 1) segments.push(cur.join(" "));
      cur = [];
    }
    if (y !== null) cur.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
    prev = y;
  }
  if (cur.length > 1) segments.push(cur.join(" "));

  const axisX = y0 <= 0 && y1 >= 0 ? sy(0) : null;
  const axisY = x0 <= 0 && x1 >= 0 ? sx(0) : null;
  const fmt = (n: number) => Number(n.toPrecision(3)).toString();

  return (
    <figure className="border-border bg-surface rounded-xl border p-2">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full max-w-sm"
        role="img"
        aria-label={`Graph of y = ${plot.expression} from x = ${fmt(x0)} to ${fmt(x1)}`}
      >
        {axisX !== null && <line x1={PAD} x2={W - PAD} y1={axisX} y2={axisX} className="stroke-border" />}
        {axisY !== null && <line x1={axisY} x2={axisY} y1={PAD} y2={H - PAD} className="stroke-border" />}
        {segments.map((d, i) => (
          <polyline
            key={i}
            points={d}
            fill="none"
            strokeWidth={2}
            className="stroke-primary"
            strokeLinejoin="round"
          />
        ))}
        <text x={PAD} y={H - 8} className="fill-muted text-[10px]">
          {fmt(x0)}
        </text>
        <text x={W - PAD} y={H - 8} textAnchor="end" className="fill-muted text-[10px]">
          {fmt(x1)}
        </text>
        <text x={4} y={PAD} className="fill-muted text-[10px]">
          {fmt(y1)}
        </text>
        <text x={4} y={H - PAD} className="fill-muted text-[10px]">
          {fmt(y0)}
        </text>
      </svg>
      <figcaption className="text-muted px-1 text-xs">
        {plot.label ? `${plot.label} · ` : ""}y = {plot.expression}
      </figcaption>
    </figure>
  );
}

/** A tappable multiple-choice question; the answer shows once the learner picks. */
export function QuizCard({ quiz }: { quiz: QuizData }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const answered = picked !== null;
  const chatId = useParams<{ chatId?: string }>()?.chatId;
  const pick = (i: number) => {
    setPicked(i);
    // A wrong pick goes into the mistake notebook (best effort; the server re-checks the quiz).
    if (i === quiz.answerIndex || !chatId) return;
    fetch("/api/mistakes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chatId, picked: i, quiz }),
    })
      .then((r) => r.json())
      .then((j: { saved?: boolean }) => setSaved(Boolean(j.saved)))
      .catch(() => {});
  };
  return (
    <div className="border-border bg-surface rounded-xl border p-3">
      <p className="text-muted mb-1 text-xs font-bold tracking-wide uppercase">Quick check</p>
      <div className="mb-2 text-[15px] font-semibold">
        <MessageText text={quiz.question} />
      </div>
      <ul className="space-y-1.5">
        {quiz.options.map((o, i) => {
          const right = i === quiz.answerIndex;
          return (
            <li key={i}>
              <button
                type="button"
                disabled={answered}
                onClick={() => pick(i)}
                aria-pressed={picked === i}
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
      {answered && (
        <div className="mt-2 text-sm" role="status">
          <p className="font-bold">
            {picked === quiz.answerIndex
              ? "Correct!"
              : `Not quite: it's ${String.fromCharCode(65 + quiz.answerIndex)}.`}
          </p>
          <MessageText text={quiz.explanation} />
          {saved && (
            <p className="text-muted mt-1 text-xs">
              Saved to your{" "}
              <a href="/app/mistakes" className="underline">
                mistake notebook
              </a>{" "}
              for a quick review later.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
