import type { Guide } from "./types";

export const whatIsMagnetism: Guide = {
  slug: "what-is-magnetism",
  kind: "explainer",
  title: "What Is Magnetism? How Magnets and Magnetic Fields Work",
  seoTitle: "What Is Magnetism? Magnets and Fields, Explained",
  description:
    "What is magnetism? How magnets, magnetic fields and electric currents are linked, the force on a wire F = BIL, a worked example and common mistakes.",
  keyword: "what is magnetism",
  keywords: [
    "what is magnetism",
    "magnetism definition",
    "how do magnets work",
    "magnetic field",
    "electromagnetism",
    "force on a current-carrying wire",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Fridge magnets, compasses, electric motors and MRI scanners all run on the same force. Here's what magnetism is, where it comes from and how to calculate it.",
  body: String.raw`
## What is magnetism?

**Magnetism is a force produced by moving electric charges. It makes magnets attract or repel each other and pushes on other moving charges.**

Every magnet has a north pole and a south pole. Like poles repel and opposite poles attract. Around every magnet is a **magnetic field**: a region where another magnet, or a moving charge, feels a force. You can see its shape by sprinkling iron filings around a bar magnet. They line up along curved lines that run from the north pole round to the south pole.

Magnetism isn't a separate force on its own. It is one half of **electromagnetism**, the same force that holds atoms together and carries [electricity](/guides/what-is-electricity) through wires.

## The intuition: a compass and a current

Put a compass next to a wire and switch on a current. The needle swings. That simple experiment, made by Hans Christian Ørsted in 1820, showed that **an electric current creates a magnetic field**.

So why is a fridge magnet magnetic when no wire is attached? Because its electrons are tiny moving charges. Each electron has a property called spin that makes it act like a minuscule magnet. In most materials those little magnets point every which way and cancel out. In **ferromagnetic** materials like iron, nickel and cobalt, neighbouring atoms line up in regions called domains. When most domains point the same way, the whole object becomes a magnet.

That also explains why heating or hammering a magnet can weaken it: you jumble the domains.

## The formulas

The strength of a magnetic field is written \(B\) and measured in **tesla (T)**. Earth's field at the surface is only about 25 to 65 microtesla. A fridge magnet is around 0.005 T, and a hospital MRI scanner is typically 1.5 or 3 T.

A charge \(q\) moving with velocity \(v\) through a field \(B\) feels a force:

\[ F = qvB\sin\theta \]

where \(\theta\) is the angle between the velocity and the field. For a straight wire of length \(L\) carrying current \(I\), the same idea gives:

\[ F = BIL\sin\theta \]

The force is largest when the wire is at right angles to the field (\(\sin 90^\circ = 1\)) and zero when the wire runs along the field. Its direction is perpendicular to both the current and the field. You find it with the right-hand rule (or Fleming's left-hand rule in UK schools).

## Worked example: force on a wire

A 0.2 m wire carries a current of 4 A through a uniform 0.5 T field. What force acts on it?

1. Wire at right angles to the field: \(F = BIL = 0.5 \times 4 \times 0.2 = 0.4\ \text{N}\).
2. Now tilt the wire so it makes 30° with the field: \(F = 0.4 \times \sin 30^\circ = 0.4 \times 0.5 = 0.2\ \text{N}\).
3. Lay it parallel to the field: \(\sin 0^\circ = 0\), so there is no force at all.

This force is exactly what spins an **electric motor**. A coil of wire sits in a magnetic field. Current flows one way on one side of the coil and the other way on the other side, so the two sides are pushed in opposite directions and the coil turns.

## Electromagnetic induction

The reverse also works. **Moving a magnet near a coil, or changing the field through it, creates a voltage.** Michael Faraday discovered this in 1831. It is how generators in power stations, wind turbines and bicycle dynamos make electricity, and how transformers change voltages.

James Clerk Maxwell later wrote the whole of electricity and magnetism as four equations. They predicted that changing electric and magnetic fields travel together as a [wave](/guides/what-is-a-wave) at the speed of light. Light itself turned out to be an electromagnetic wave.

## Common mistakes

- **Thinking all metals are magnetic.** Aluminium, copper, gold and most coins aren't attracted to a fridge magnet. Only ferromagnetic materials (iron, nickel, cobalt and some alloys) stick strongly.
- **Confusing magnetic poles with electric charges.** You can have a lone positive charge, but cutting a magnet in half never gives a lone north pole. You get two smaller magnets, each with both poles.
- **Forgetting the angle.** \(F = BIL\) only applies when the wire is perpendicular to the field. Otherwise multiply by \(\sin\theta\).
- **Mixing up Earth's poles.** The pole near the geographic North Pole is magnetically a *south* pole. That's why the north end of a compass needle points to it.

## A short history

People knew about lodestone, a naturally magnetic rock, more than 2,000 years ago, and compasses were used for navigation in China by around the 11th century. William Gilbert's *De Magnete* (1600) argued that Earth itself is a giant magnet. Ørsted linked currents and magnetism in 1820, Faraday found induction in 1831, and Maxwell unified the two in the 1860s.

You can ask Faraday or Maxwell about their experiments directly: both are among the [Physics tutors](/app/explore?tag=Physics) on Sippa, and so is Nikola Tesla, whose alternating-current motors run on rotating magnetic fields.

## Practise it with an AI tutor

> "Explain why a bar magnet cut in half gives two magnets, using domains, and then quiz me with three questions."
>
> "Give me three F = BIL problems with different angles. Check each step of my working, but don't give me the answer until I try."
>
> "Walk me through how an electric motor works, one part at a time, asking me to predict what happens next."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard textbook treatments (OpenStax University Physics Vol. 2) and Britannica. The worked example was recalculated by hand and with Python; field strengths are typical published ranges.",
  faq: [
    {
      q: "What is magnetism in simple words?",
      a: "Magnetism is a force caused by moving electric charges. It makes magnets pull or push on each other and on some metals like iron.",
    },
    {
      q: "What causes magnetism?",
      a: "Moving charges. In a wire, it's the current. In a permanent magnet, it's the spin of electrons, lined up in regions called domains.",
    },
    {
      q: "What are the 3 magnetic metals?",
      a: "Iron, nickel and cobalt are the three common ferromagnetic metals. Some rare-earth metals like gadolinium and alloys such as neodymium magnets are also strongly magnetic.",
    },
    {
      q: "What is the unit of a magnetic field?",
      a: "The tesla (T). Earth's surface field is about 25 to 65 microtesla; MRI scanners use 1.5 to 3 T.",
    },
    {
      q: "Is magnetism the same as electricity?",
      a: "They are two sides of one force, electromagnetism. Currents make magnetic fields, and changing magnetic fields make voltages.",
    },
    {
      q: "Why don't magnets stick to aluminium?",
      a: "Aluminium isn't ferromagnetic: its atoms don't line up into magnetic domains, so it's only very weakly affected by a magnet.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 2: Magnetic forces and fields",
      url: "https://openstax.org/details/books/university-physics-volume-2",
    },
    { label: "Britannica: Magnetism", url: "https://www.britannica.com/science/magnetism" },
    {
      label: "Khan Academy: Magnetic forces, magnetic fields, and Faraday's law",
      url: "https://www.khanacademy.org/science/physics/magnetic-forces-and-magnetic-fields",
    },
  ],
  related: ["what-is-electricity", "ohms-law", "physics-formulas"],
};
