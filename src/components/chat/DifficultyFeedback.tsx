"use client";

import { useState } from "react";
import type { DifficultyLevel } from "@/lib/tutor/difficulty";
import { cn } from "@/lib/utils";

export type DifficultyFeedbackProps = {
  chatId: string;
  /** The saved tutor reply's id (positive; omit the component while it's still streaming). */
  messageId: number;
  /** Already-saved choice, if any. */
  initial?: DifficultyLevel | null;
  className?: string;
};

/** "Too easy / Too hard" under a tutor reply; the next lesson plan adapts to it. */
export function DifficultyFeedback({
  chatId,
  messageId,
  initial = null,
  className,
}: DifficultyFeedbackProps) {
  const [level, setLevel] = useState<DifficultyLevel | null>(initial);
  const [saving, setSaving] = useState(false);

  async function pick(next: DifficultyLevel) {
    if (saving || next === level) return;
    const prev = level;
    setLevel(next);
    setSaving(true);
    try {
      const res = await fetch(`/api/chats/${chatId}/difficulty`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messageId, level: next }),
      });
      if (!res.ok) setLevel(prev);
    } catch {
      setLevel(prev);
    } finally {
      setSaving(false);
    }
  }

  const btn = (l: DifficultyLevel, label: string) => (
    <button
      type="button"
      onClick={() => pick(l)}
      aria-pressed={level === l}
      disabled={saving}
      className={cn(
        "rounded-full border px-2 py-0.5 transition-colors",
        level === l ? "border-text bg-text text-bg" : "border-border hover:bg-surface-2",
      )}
    >
      {label}
    </button>
  );

  return (
    <div
      className={cn("text-muted flex items-center gap-1 text-[11px]", className)}
      role="group"
      aria-label="How was the difficulty?"
    >
      {btn("easy", "Too easy")}
      {btn("hard", "Too hard")}
      {level && <span className="ml-1">Got it, next time I&apos;ll adjust.</span>}
    </div>
  );
}
