"use client";

import { useRef, useState } from "react";
import { saveQuizStart } from "@/lib/quiz-start";

/**
 * "Try asking" chips on a tutor's page. A tap stores the question (same one-use cookie the
 * onboarding flow uses) and opens a fresh chat, where it is sent as the first message.
 * Signed out, the same cookie survives sign-up, so the question is waiting afterwards.
 */
export function TryAsking({
  characterId,
  questions,
  signedIn,
  signupHref,
  newChat,
}: {
  characterId: string;
  questions: string[];
  signedIn: boolean;
  signupHref: string;
  newChat: (form: FormData) => Promise<void>;
}) {
  const form = useRef<HTMLFormElement>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const ask = (q: string) => {
    setBusy(q);
    saveQuizStart({ c: characterId, r: q });
    if (signedIn) form.current?.requestSubmit();
    else location.href = signupHref;
  };
  return (
    <div>
      <h2 className="text-muted text-xs font-bold tracking-[0.08em] uppercase">Try asking</h2>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {questions.map((q) => (
          <li key={q}>
            <button
              type="button"
              onClick={() => ask(q)}
              disabled={busy !== null}
              className="bg-surface border-border hover:border-text h-full w-full rounded-xl rounded-tl-sm border p-3 text-left text-sm leading-snug transition-colors disabled:opacity-60"
            >
              {busy === q ? "Opening the chat…" : q}
            </button>
          </li>
        ))}
      </ul>
      <form ref={form} action={newChat} hidden>
        <input type="hidden" name="character_id" value={characterId} />
      </form>
    </div>
  );
}
