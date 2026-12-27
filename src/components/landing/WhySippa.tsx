import Image from "next/image";
import { whySippa } from "@/data/landing";
import { withBase } from "@/lib/paths";

/** "How Sippa teaches": the six things the tutor does, each with its 3D brand icon. */
export function WhySippa() {
  return (
    <section id="why" aria-labelledby="why-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <h2
        id="why-title"
        className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-[44px] sm:leading-[1.05]"
      >
        How Sippa teaches
      </h2>
      <p className="text-muted mt-3 max-w-2xl text-lg font-semibold">
        Not a chatbot that hands out answers. A tutor that finds your level, checks its work and keeps you
        practising.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {whySippa.map((item) => (
          <li key={item.title} className="border-border bg-surface flex gap-4 rounded-2xl border p-5">
            <span className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-black">
              <Image
                src={withBase(`/brand/feature-${item.icon}.jpg`)}
                alt=""
                width={128}
                height={128}
                className="h-full w-full scale-110 object-cover"
              />
            </span>
            <div>
              <h3 className="font-display text-lg leading-snug font-extrabold">{item.title}</h3>
              <p className="text-muted mt-1 text-sm leading-relaxed font-semibold">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
