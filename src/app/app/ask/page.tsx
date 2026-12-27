import type { Metadata } from "next";
import Link from "next/link";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { buttonClass } from "@/components/ui/button";
import { subjects } from "@/config/subjects";
import { characterById } from "@/data/characters";
import { requireAdult } from "@/lib/auth";
import { STARTER_TUTOR } from "@/lib/placement/session";
import { tutorStarters } from "@/lib/tutor/starters";
import { TryAsking } from "@/components/TryAsking";
import { newChat, startChat } from "../chats/actions";

export const metadata: Metadata = { title: "Ask a tutor", robots: { index: false } };

/**
 * The "Ask" hub (centre button on mobile): one tap from a question or a photo of homework
 * to the right tutor. Picks the starter tutor per subject; Explore has the full roster.
 */
export default async function AskPage() {
  await requireAdult("/app/ask");
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6 md:py-8">
      <header>
        <h1 className="text-3xl font-extrabold tracking-[-0.03em]">What are you stuck on?</h1>
        <p className="text-muted mt-2">
          Pick a subject. In the chat, tap <span aria-hidden="true">📷</span> to send a photo of your
          homework, or the mic to just say it.
        </p>
      </header>
      <ul className="space-y-4">
        {subjects.map((s) => {
          const tutor = characterById(STARTER_TUTOR[s.id]);
          if (!tutor) return null;
          return (
            <li key={s.id} className="border-border rounded-2xl border p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                  <CharacterAvatar id={tutor.id} name={tutor.name} sizes="56px" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-extrabold">
                    <span aria-hidden="true">{s.emoji}</span> {s.label}
                  </h2>
                  <p className="text-muted truncate text-sm">with {tutor.name}</p>
                </div>
                <form action={startChat}>
                  <input type="hidden" name="character_id" value={tutor.id} />
                  <button type="submit" className={buttonClass({ size: "sm" })}>
                    Open chat
                  </button>
                </form>
              </div>
              <div className="mt-4">
                <TryAsking
                  characterId={tutor.id}
                  questions={tutorStarters(s.id).slice(0, 2)}
                  signedIn
                  signupHref="/app/ask"
                  newChat={newChat}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="text-muted text-sm">
        Want a different tutor?{" "}
        <Link href="/app/explore" className="text-text font-semibold underline">
          See all tutors
        </Link>
        .
      </p>
    </div>
  );
}
