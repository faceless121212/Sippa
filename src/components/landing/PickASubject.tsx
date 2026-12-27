"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { subjects, type SubjectId } from "@/config/subjects";
import { tutorsBySubject } from "@/data/landing";
import { exploreHref } from "@/lib/explore-params";
import { appUrl } from "@/lib/paths";
import { cn } from "@/lib/utils";
import { CharacterCard } from "../CharacterCard";
import { buttonClass } from "../ui/button";

/** Accessible tabs (WAI-ARIA tabs pattern) choosing a subject, with its tutors below. */
export function PickASubject() {
  const [active, setActive] = useState<SubjectId>("math");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = subjects.length - 1;
    const next =
      e.key === "ArrowRight"
        ? i === last
          ? 0
          : i + 1
        : e.key === "ArrowLeft"
          ? i === 0
            ? last
            : i - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(subjects[next].id);
    tabRefs.current[next]?.focus();
  };

  const current = subjects.find((s) => s.id === active)!;

  return (
    <section
      id="subjects"
      aria-labelledby="subjects-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-16 pb-6 sm:px-6 md:pt-24 md:pb-8"
    >
      <h2
        id="subjects-title"
        className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-[44px] sm:leading-[1.05]"
      >
        Pick a subject
      </h2>

      <div role="tablist" aria-label="Subjects" className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {subjects.map((s, i) => {
          const selected = s.id === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`panel-${s.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(s.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors sm:p-5",
                selected
                  ? "border-text bg-surface shadow-[0_0_0_1px_var(--text)]"
                  : "border-border bg-bg hover:bg-surface",
              )}
            >
              <span className="flex items-center gap-2">
                <span
                  className="bg-surface-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg"
                  aria-hidden="true"
                >
                  {s.emoji}
                </span>
                <span className="font-display text-lg leading-tight font-bold sm:text-xl">{s.label}</span>
              </span>
              <span className="mt-2 hidden text-sm font-semibold sm:block">{s.blurb}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${active}`}
        aria-labelledby={`tab-${active}`}
        tabIndex={0}
        className="mt-8 rounded-xl"
      >
        <p className="font-semibold">{current.topics.join(" · ")}</p>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {tutorsBySubject(active).map((c, i) => (
            <li key={c.id} className="animate-rise" style={{ animationDelay: `${i * 70}ms` }}>
              <Link href={appUrl(`/app/c/${c.id}`)} className="block h-full rounded-xl">
                <CharacterCard character={c} className="h-full" minimal />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Link href={appUrl(exploreHref({ tag: current.tag }))} className={buttonClass()}>
            Learn {current.label} — free
          </Link>
        </div>
        <p className="mt-4 text-sm font-semibold">
          AI portrayals of scientists who died long ago — never living people.
        </p>
      </div>
    </section>
  );
}
