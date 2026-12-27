"use client";

import katex from "katex";
import { useEffect, useState } from "react";
import type { StepsData } from "@/lib/tutor/tools";
import { whyStepMessage } from "@/lib/tutor/whiteboard";

const STAGGER_MS = 900;

/** KaTeX escapes its input and runs with trust off, so its HTML is safe to inject. */
function tex(t: string): string {
  return katex.renderToString(t, { displayMode: true, throwOnError: false, output: "htmlAndMathml" });
}

/**
 * "Solve it on screen": a worked solution on a chalkboard, revealed one step at a time
 * (all at once with reduced motion). Each step has "Why?", which asks the tutor about it.
 */
export function WhiteboardCard({ steps, onAsk }: { steps: StepsData; onAsk?: (text: string) => void }) {
  const total = steps.steps.length;
  const [shown, setShown] = useState(1);

  useEffect(() => {
    if (shown >= total) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(
      () => setShown(reduce ? total : (n) => Math.min(total, n + 1)),
      reduce ? 0 : STAGGER_MS,
    );
    return () => clearTimeout(t);
  }, [shown, total]);

  const done = shown >= total;
  return (
    <figure
      className="max-w-md overflow-hidden rounded-xl border border-[#2f3b33] bg-[#17211b] text-[#eef3ec] shadow-inner"
      aria-label={`Worked solution: ${steps.title}`}
    >
      <figcaption className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="text-sm font-bold">{steps.title}</span>
        {!done && (
          <button
            type="button"
            onClick={() => setShown(total)}
            className="shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold text-white/70 hover:bg-white/10 hover:text-white"
          >
            Show all
          </button>
        )}
      </figcaption>
      <ol className="space-y-1 px-4 py-3" aria-live="polite">
        {steps.steps.slice(0, shown).map((s, i) => (
          <li key={i} className="animate-msg rounded-lg py-1.5 motion-reduce:animate-none">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/30 text-[11px] font-bold text-white/80">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug">{s.text}</p>
                {s.tex && (
                  <div
                    className="mt-1 overflow-x-auto text-[#f5f7c8] [&_.katex-display]:my-1 [&_.katex-display]:text-left"
                    dangerouslySetInnerHTML={{ __html: tex(s.tex) }}
                  />
                )}
              </div>
              {onAsk && (
                <button
                  type="button"
                  onClick={() => onAsk(whyStepMessage(steps, i))}
                  aria-label={`Why step ${i + 1}?`}
                  className="shrink-0 rounded-md border border-white/20 px-2 py-0.5 text-xs font-semibold text-white/80 hover:border-white/50 hover:text-white"
                >
                  Why?
                </button>
              )}
            </div>
          </li>
        ))}
      </ol>
      {done && steps.answer && (
        <p className="border-t border-white/10 px-4 py-2.5 text-sm">
          <span className="font-bold text-[#c6ff00]">Answer:</span> {steps.answer}
        </p>
      )}
    </figure>
  );
}
