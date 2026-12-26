import type { Guide } from "./types";

export const noethersTheorem: Guide = {
  slug: "noethers-theorem",
  kind: "explainer",
  title: "Noether's Theorem Explained: Why Symmetry Means Conservation",
  seoTitle: "Noether's Theorem Explained: Symmetry and Conservation",
  description:
    "Noether's theorem explained simply: how every symmetry of nature gives a conservation law, with energy, momentum and angular momentum as examples.",
  keyword: "noether's theorem",
  keywords: [
    "noether's theorem",
    "noether theorem",
    "noether's theorem explained",
    "symmetry and conservation laws",
    "emmy noether",
    "conservation of energy symmetry",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Why is energy conserved? Emmy Noether's 1918 theorem gives the deepest answer physics has: because the laws of nature don't change over time.",
  body: String.raw`
## What is Noether's theorem?

**Noether's theorem says that every continuous symmetry of the laws of physics comes with a conserved quantity.**

If the laws are the same today as tomorrow, energy is conserved. If they're the same here as over there, momentum is conserved. If they're the same whichever way you face, angular momentum is conserved. Conservation laws that students learn as separate facts all turn out to be consequences of symmetry.

Emmy Noether proved it in 1915 and published it in 1918. Many physicists rank it among the most important results in theoretical physics.

## The intuition: an experiment that doesn't care when or where

Do a simple experiment: roll a ball down a ramp and time it. Repeat it next Tuesday. Move the whole set-up to another room. Turn it to face north instead of east. If nothing else changes, you get the same result every time. Physicists call that **symmetry**: you can shift time, shift position or rotate, and the laws behave identically.

Noether's insight was that each of those "doesn't care" facts forces something to stay constant:

| If the laws don't change when you... | ...this is conserved |
|---|---|
| shift in time | energy |
| shift in space | linear momentum |
| rotate | angular momentum |
| change the phase of a quantum field | electric charge |

"Continuous" matters: the symmetry must work for any shift, however small, not just jumps like a mirror flip.

## The idea in equations

Noether's theorem lives in **Lagrangian mechanics**, a reformulation of Newton's laws. You describe a system by its Lagrangian \(L\), usually kinetic energy minus potential energy:

\[ L = T - V \]

The equations of motion come from the Euler–Lagrange equation:

\[ \frac{d}{dt}\left(\frac{\partial L}{\partial \dot q}\right) = \frac{\partial L}{\partial q} \]

where \(q\) is a coordinate (like position) and \(\dot q\) is its rate of change (like velocity). The quantity \(\partial L/\partial \dot q\) is called the momentum conjugate to \(q\).

## Worked example: where momentum conservation comes from

Take a ball moving along a line with no forces, so no potential energy:

1. The Lagrangian is \(L = \tfrac{1}{2}m\dot x^2\). It contains the velocity \(\dot x\) but not the position \(x\) itself. That's the symmetry: shifting the ball to any other position doesn't change \(L\).
2. So \(\partial L/\partial x = 0\).
3. The Euler–Lagrange equation becomes \(\dfrac{d}{dt}\left(\dfrac{\partial L}{\partial \dot x}\right) = 0\).
4. And \(\partial L/\partial \dot x = m\dot x = mv\), which is ordinary [momentum](/guides/what-is-momentum). Its time derivative is zero, so **momentum is conserved**.

Now add a hill, \(V(x)\), that depends on position. The symmetry breaks (moving the ball changes its potential energy), \(\partial L/\partial x \neq 0\), and momentum is no longer conserved. That's exactly what happens: a ball rolling up a hill slows down.

The same logic with time instead of position gives conservation of [energy](/guides/what-is-energy), as long as \(L\) doesn't depend explicitly on time.

## Why it matters

- **It explains conservation laws.** Energy is conserved because the laws of physics don't change over time. That's a deeper "why" than "it's an experimental fact".
- **It guides new physics.** Particle physicists build theories by choosing symmetries first. The Standard Model of particle physics is organised around symmetry groups, and conservation of electric charge follows from one of them.
- **It flags where conservation fails.** In an expanding universe the laws aren't symmetric in time on cosmic scales, which is why energy conservation becomes subtle in cosmology.

## Common misconceptions

- **"Noether invented conservation laws."** They were known long before. She showed *why* they hold and how to find new ones.
- **"Any symmetry gives a conservation law."** Only continuous symmetries of the action do. A discrete symmetry like mirror reflection doesn't give a Noether current.
- **"You need Einstein's relativity for this."** The theorem applies to ordinary Newtonian mechanics too, as the example above shows. It was, however, born from questions about energy in general relativity.

## A short history

Emmy Noether (1882–1935) was a German mathematician. David Hilbert and Felix Klein invited her to Göttingen in 1915 to help with a puzzle about energy in Einstein's new general relativity. She solved it with the theorem now named after her, published in 1918 as "Invariante Variationsprobleme". Women were barred from becoming professors at the time, and for years she lectured under Hilbert's name, often without pay. She then went on to reshape abstract algebra. Forced out of Germany by the Nazis in 1933, she taught at Bryn Mawr College in the United States until her death in 1935. Einstein called her a creative mathematical genius in his tribute.

You can ask Emmy Noether about her theorem directly: she is one of Sippa's [Math tutors](/app/explore?tag=Mathematics). See also our list of [famous mathematicians](/guides/famous-mathematicians).

## Check your understanding

These short questions test the idea rather than the algebra. Try to answer before reading on.

1. **A puck slides on a perfectly level, frictionless table. Which quantities are conserved?** Moving the puck anywhere on the table changes nothing, so horizontal momentum is conserved. The set-up doesn't change over time either, so energy is conserved.
2. **A ball rolls on a slope. Is its momentum along the slope conserved?** No. Moving the ball up or down the slope changes its potential energy, so there is no symmetry in that direction, and gravity changes its momentum.
3. **A planet orbits the Sun. Which symmetry explains Kepler's second law?** The Sun's gravity pulls the same way in every direction around it, so the system has rotational symmetry. That conserves angular momentum, which is exactly what Kepler's equal-areas law expresses. See [Kepler's laws](/guides/keplers-laws).
4. **If the strength of gravity slowly changed over the centuries, what would stop being conserved?** Energy, because the laws would no longer be the same at every moment in time.

## Where you meet it in a physics course

Most students first see Noether's theorem in a second-year classical mechanics course, after learning Lagrangian mechanics. It comes back in quantum mechanics, where symmetries are described by operators that commute with the Hamiltonian. It comes back again in quantum field theory and particle physics, where symmetries of the fields lead to conserved charges. You don't need the full theorem to benefit from the idea, though. Whenever you solve a problem, it is worth asking first: "What doesn't change here?" The answer usually tells you which conservation law will make the problem easy.

## Practise it with an AI tutor

> "Explain Noether's theorem to me using a ball on a flat table and then on a hill, and ask me which quantity is conserved in each case."
>
> "Walk me through the Euler–Lagrange equation for a pendulum, then show me which symmetry it has and what is conserved."
>
> "I know Newton's laws but not Lagrangians. Teach me the minimum I need to follow a proof of Noether's theorem."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard classical mechanics treatments of Lagrangian mechanics, Britannica and the MacTutor biography of Emmy Noether. The worked example follows the textbook derivation and was checked step by step.",
  faq: [
    {
      q: "What does Noether's theorem say in simple terms?",
      a: "Every continuous symmetry in the laws of physics corresponds to a conserved quantity. Symmetry in time gives energy conservation; symmetry in space gives momentum conservation.",
    },
    {
      q: "Why is energy conserved according to Noether?",
      a: "Because the laws of physics are the same at every moment. That time-translation symmetry implies conservation of energy.",
    },
    {
      q: "When did Emmy Noether prove her theorem?",
      a: "She proved it in 1915 in Göttingen and published it in 1918.",
    },
    {
      q: "What symmetry gives conservation of momentum?",
      a: "Translation symmetry in space: if the laws are the same everywhere, linear momentum is conserved.",
    },
    {
      q: "Is Noether's theorem hard to understand?",
      a: "The idea is simple. The proof needs calculus and Lagrangian mechanics, usually taught in second-year university physics.",
    },
    {
      q: "What else is Emmy Noether known for?",
      a: "She was a founder of modern abstract algebra, especially the theory of rings and ideals. Noetherian rings are named after her.",
    },
  ],
  sources: [
    {
      label: "MacTutor: Emmy Noether biography",
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Noether_Emmy/",
    },
    { label: "Wikipedia: Noether's theorem", url: "https://en.wikipedia.org/wiki/Noether%27s_theorem" },
    { label: "Britannica: Emmy Noether", url: "https://www.britannica.com/biography/Emmy-Noether" },
  ],
  related: ["what-is-momentum", "what-is-energy", "famous-mathematicians"],
};
