import Link from "next/link";
import { buttonClass } from "@/components/ui/button";

/**
 * Home card that points existing learners at features they would otherwise never find:
 * the placement test (new sign-ups are sent there, older accounts never were), homework
 * photos, voice mode and the formula sheets.
 */
export function WhatsNew({ placed }: { placed: boolean }) {
  const tiles = [
    {
      emoji: "📷",
      title: "Snap your homework",
      text: "Open any tutor chat and tap the camera. You get hints on your own working, not just the answer.",
      href: "/app/explore",
      cta: "Pick a tutor",
    },
    {
      emoji: "🎙️",
      title: "Talk out loud",
      text: "Turn on Voice in a chat's top bar, then tap the mic. Your tutor answers in their own voice.",
      href: "/app/explore",
      cta: "Try voice",
    },
    {
      emoji: "📄",
      title: "Free formula sheets",
      text: "AP, GCSE and A-level sheets with every formula explained, plus a PDF to print.",
      href: "/formula-sheets",
      cta: "Open the sheets",
    },
  ];
  return (
    <section aria-labelledby="whats-new" className="space-y-3">
      {!placed && (
        <div className="bg-primary flex flex-col gap-3 rounded-2xl p-5 text-black sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 id="whats-new" className="text-xl font-extrabold tracking-[-0.02em]">
              Find your level in 2 minutes
            </h2>
            <p className="mt-1 text-sm text-black/75">
              5–8 questions that adapt to your answers. Your tutors then know what to teach you first.
            </p>
          </div>
          <Link href="/app/welcome" className={buttonClass({ variant: "secondary", className: "shrink-0" })}>
            Take the placement test
          </Link>
        </div>
      )}
      {placed && (
        <h2 id="whats-new" className="text-xl font-extrabold tracking-[-0.02em]">
          New on Sippa
        </h2>
      )}
      <ul className="grid gap-3 sm:grid-cols-3">
        {tiles.map((t) => (
          <li key={t.title} className="border-border flex flex-col rounded-2xl border p-4">
            <p className="font-bold">
              <span aria-hidden="true">{t.emoji}</span> {t.title}
            </p>
            <p className="text-muted mt-1 flex-1 text-sm">{t.text}</p>
            <Link href={t.href} className="text-primary-ink mt-3 text-sm font-bold hover:underline">
              {t.cta} →
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
