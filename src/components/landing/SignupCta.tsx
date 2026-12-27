import { ArrowRight } from "@/components/icons";
import Link from "next/link";
import { appComingSoon, appUrl } from "@/lib/paths";
import { signupHref } from "@/lib/signup";
import { CharacterAvatar } from "../CharacterAvatar";

const TUTORS = [
  { id: "srinivasa-ramanujan", name: "Srinivasa Ramanujan", pos: "left-0 top-6 rotate-[-8deg]" },
  { id: "isaac-newton", name: "Isaac Newton", pos: "left-16 top-0 rotate-[2deg]" },
  { id: "alan-turing", name: "Alan Turing", pos: "left-34 top-8 rotate-[9deg]" },
];

/** Final call to action: every landing CTA leads to sign-up. */
export function SignupCta() {
  return (
    // On the static landing before the app is live, every app button jumps here.
    <section
      id={appComingSoon ? "coming-soon" : "join"}
      aria-labelledby="join-title"
      className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-24"
    >
      <div className="bg-primary relative overflow-hidden rounded-3xl p-8 text-black sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(0_0_0/0.09)_1.5px,transparent_1.5px)] bg-[size:18px_18px]"
        />
        <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center">
          <div className="flex-1">
            <h2
              id="join-title"
              className="text-3xl leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-5xl"
            >
              Your first lesson is free.
            </h2>
            <p className="mt-3 max-w-md text-lg font-bold text-black">
              Find your level in 2 minutes, then learn with Newton, Ramanujan, Curie or Turing. 30 free
              messages a day, no card.
            </p>
            {appComingSoon ? (
              <p className="mt-6 inline-flex rounded-xl bg-black px-5 py-3 font-bold text-white">
                Opening soon — the app launches shortly.
              </p>
            ) : (
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={signupHref()}
                  className="group inline-flex items-center gap-2 rounded-xl bg-black px-5 py-3 font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  Start learning free
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href={appUrl("/app/explore")}
                  className="inline-flex items-center rounded-xl border-2 border-black px-5 py-3 font-bold transition-colors hover:bg-black/5"
                >
                  Meet the tutors
                </Link>
              </div>
            )}
          </div>
          <div className="relative hidden h-52 w-64 shrink-0 sm:block" aria-hidden="true">
            {TUTORS.map((t, i) => (
              <div
                key={t.id}
                className={`absolute h-40 w-30 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-[var(--primary)] ${t.pos}`}
                style={{ zIndex: i === 1 ? 2 : 1 }}
              >
                <CharacterAvatar id={t.id} name={t.name} sizes="120px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
