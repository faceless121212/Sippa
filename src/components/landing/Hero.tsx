import { sampleCharacters } from "@/data/landing";
import Link from "next/link";
import { signupHref } from "@/lib/signup";
import { CharacterAvatar } from "../CharacterAvatar";
import { buttonClass } from "../ui/button";
import { TutorMock } from "./TutorMock";

const faces = ["isaac-newton", "marie-curie", "leonhard-euler", "alan-turing", "ada-lovelace"].map((id) =>
  sampleCharacters.find((c) => c.id === id)!,
);

export function Hero() {
  return (
    <section className="border-border relative border-b" aria-labelledby="hero-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_75%)] bg-[size:22px_22px]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <p className="border-border bg-bg mb-5 inline-flex items-center gap-2 rounded-lg border px-3 py-1 text-sm font-bold">
            <span className="bg-primary h-2 w-2 rounded-full ring-2 ring-black/10" aria-hidden="true" />
            Free · No card · 18+
          </p>
          <h1
            id="hero-title"
            className="text-[40px] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[68px]"
          >
            Learn STEM from the{" "}
            <span className="bg-primary text-on-primary rounded-lg box-decoration-clone px-2">
              greatest minds.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed font-semibold">
            Math, physics, chemistry and CS — with Newton, Curie, Euler and Turing as your AI tutors.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={signupHref()} className={buttonClass({ size: "lg" })}>
              Start learning free
            </Link>
            <Link href="#subjects" className={buttonClass({ variant: "secondary", size: "lg" })}>
              Pick a subject
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <ul className="flex -space-x-2" aria-label="Some of the tutors on Sippa">
              {faces.map((c) => (
                <li key={c.id} className="ring-bg h-9 w-9 overflow-hidden rounded-full ring-2">
                  <CharacterAvatar id={c.id} name={c.name} sizes="36px" />
                </li>
              ))}
            </ul>
            <p className="text-muted text-sm font-semibold">
              <span className="text-text">34 tutors</span> · placement test · homework photos · voice
            </p>
          </div>
        </div>
        <TutorMock />
      </div>
    </section>
  );
}
