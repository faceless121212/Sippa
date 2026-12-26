import { heroLesson, sampleCharacters } from "@/data/landing";
import { CharacterAvatar } from "../CharacterAvatar";
import { MessageText } from "../chat/MessageText";

/** Hero illustration: a short sample lesson, showing how a tutor guides instead of just answering. */
export function TutorMock() {
  const tutor = sampleCharacters.find((c) => c.id === heroLesson.tutorId)!;
  return (
    <figure
      aria-label={`Sample lesson: ${heroLesson.subject.label} with ${tutor.name}`}
      className="border-border bg-surface relative rounded-2xl border p-4 shadow-2xl sm:p-5"
    >
      <figcaption className="border-border flex items-center gap-3 border-b pb-3">
        <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
          <CharacterAvatar id={tutor.id} name={tutor.name} sizes="40px" />
        </span>
        <span className="min-w-0">
          <span className="block font-bold">{tutor.name}</span>
          <span className="text-muted block text-xs font-semibold">
            {heroLesson.subject.emoji} {heroLesson.subject.label} tutor · AI
          </span>
        </span>
      </figcaption>
      <ol className="mt-4 space-y-3 text-[15px] leading-relaxed">
        {heroLesson.messages.map((m, i) =>
          m.from === "user" ? (
            <li key={i} className="flex justify-end">
              <span className="bg-text text-bg max-w-[85%] rounded-2xl rounded-br-md px-4 py-2.5">
                {m.text}
              </span>
            </li>
          ) : (
            <li key={i} className="flex">
              <span className="bg-surface-2 max-w-[90%] rounded-2xl rounded-bl-md px-4 py-2.5">
                <MessageText text={m.text} />
              </span>
            </li>
          ),
        )}
      </ol>
    </figure>
  );
}
