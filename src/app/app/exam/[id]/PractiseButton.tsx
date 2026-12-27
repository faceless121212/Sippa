"use client";

import { useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { saveQuizStart } from "@/lib/quiz-start";
import { newChat } from "../../chats/actions";

/**
 * "Practise this topic with <tutor>": stores the first message in the one-use quiz-start
 * cookie and opens a fresh chat, which sends it (same mechanism as TryAsking).
 */
export function PractiseButton({
  tutorId,
  tutorName,
  topic,
  message,
}: {
  tutorId: string;
  tutorName: string;
  topic: string;
  message: string;
}) {
  const form = useRef<HTMLFormElement>(null);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <button
        type="button"
        disabled={busy}
        onClick={() => {
          setBusy(true);
          saveQuizStart({ c: tutorId, r: message.slice(0, 300) });
          form.current?.requestSubmit();
        }}
        className={buttonClass({ size: "sm" })}
      >
        {busy ? "Opening the chat…" : `Practise ${topic.toLowerCase()} with ${tutorName.split(" ").pop()}`}
      </button>
      <form ref={form} action={newChat} hidden>
        <input type="hidden" name="character_id" value={tutorId} />
      </form>
    </>
  );
}
