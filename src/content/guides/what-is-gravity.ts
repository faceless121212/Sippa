import type { Guide } from "./types";

export const whatIsGravity: Guide = {
  slug: "what-is-gravity",
  kind: "explainer",
  title: "What Is Gravity? Newton's Law, g = 9.8 and Einstein's View",
  seoTitle: "What Is Gravity? Newton's Law and Einstein, Explained",
  description:
    "What is gravity? Newton's law of universal gravitation, why g is 9.8 m/s², a worked example, weight vs mass, and how Einstein explained gravity.",
  keyword: "what is gravity",
  keywords: [
    "what is gravity",
    "law of universal gravitation",
    "gravity definition",
    "acceleration due to gravity",
    "newton's law of gravity",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Gravity holds you to the ground, keeps the Moon in orbit and shapes galaxies. Here is what it is, how to calculate it and why Einstein rewrote the story.",
  body: String.raw`
## What is gravity?

Drop your keys and they fall. The Moon circles the Earth, the Earth circles the Sun, and the Sun circles the centre of the Milky Way. One force is behind all of it.

**Gravity is the attraction between any two objects that have mass. The more massive the objects and the closer they are, the stronger the pull.**

It is the weakest of the four fundamental forces, yet it dominates the universe on large scales because it always attracts and reaches across any distance.

## The intuition: everything pulls on everything

You are pulling on the Earth right now, just as the Earth pulls on you. The forces are equal in size (Newton's third law). The Earth barely moves because it's about \(10^{23}\) times more massive than you.

You also attract the person next to you, your desk and your phone. Those forces are real but tiny, because gravity is only noticeable when at least one of the objects is enormous, like a planet.

## Newton's law of universal gravitation

Isaac Newton described gravity with one equation:

\[ F = \frac{G m_1 m_2}{r^2} \]

- \(F\) is the gravitational force in newtons.
- \(m_1\) and \(m_2\) are the two masses in kilograms.
- \(r\) is the distance between their centres in metres.
- \(G \approx 6.674 \times 10^{-11}\ \text{N·m}^2/\text{kg}^2\) is the gravitational constant.

This is an **inverse-square law**. Double the distance and the force drops to a quarter. Triple it and it drops to a ninth.

## Why g is 9.8 m/s²

Near Earth's surface, every falling object (ignoring air resistance) accelerates at the same rate, called \(g\). Newton's law explains why. The force on a mass \(m\) is \(F = \dfrac{GMm}{R^2}\), where \(M\) and \(R\) are Earth's mass and radius. Dividing by \(m\) gives the acceleration:

\[ g = \frac{GM}{R^2} = \frac{(6.674 \times 10^{-11})(5.972 \times 10^{24})}{(6.371 \times 10^{6})^2} \approx 9.8\ \text{m/s}^2 \]

The mass of the falling object cancels out. That's why a hammer and a feather hit the ground together on the airless Moon, as astronaut David Scott showed during Apollo 15 in 1971.

## Worked examples

**Example 1: two people.** How strongly do two 70 kg people 1 m apart attract each other?

\[ F = \frac{(6.674 \times 10^{-11})(70)(70)}{1^2} \approx 3.3 \times 10^{-7}\ \text{N} \]

That's about a third of a millionth of a newton: far too small to feel.

**Example 2: falling.** A ball is dropped from 20 m. How long does it take to land (ignoring air resistance)? Use \(h = \tfrac{1}{2}gt^2\):

1. Rearrange: \(t = \sqrt{\dfrac{2h}{g}}\).
2. Substitute: \(t = \sqrt{\dfrac{2 \times 20}{9.81}} \approx 2.0\ \text{s}\).

## Weight vs mass

**Mass** is how much matter an object contains, measured in kilograms. It's the same everywhere.

**Weight** is the gravitational force on that mass, measured in newtons: \(W = mg\). A 60 kg person weighs about 589 N on Earth. On the Moon, where \(g\) is about 1.6 m/s², they'd weigh about 97 N, but their mass is still 60 kg.

## Orbits: falling around the Earth

Newton imagined firing a cannonball horizontally from a very tall mountain. Fire it faster and it lands further away. Fire it fast enough, about 7.9 km/s near the surface, and the ground curves away beneath it as fast as it falls. It never lands. That's an orbit.

Astronauts on the International Space Station feel weightless not because there's no gravity there (it's about 90% as strong as at the surface) but because they and the station are falling together. The orbits of the planets follow [Kepler's laws](/guides/keplers-laws), which Newton showed come straight from his law of gravity.

## Einstein's view: curved spacetime

Newton's law works brilliantly for most purposes, but it doesn't say *how* gravity reaches across space. In 1915 Albert Einstein's general theory of relativity gave a new answer: mass and energy **curve spacetime**, and objects move along the straightest possible paths through that curved spacetime.

General relativity explains things Newton's law can't, such as the slow shift of Mercury's orbit, light bending around the Sun, time running slower near massive objects (GPS satellites must correct for it), and [black holes](/guides/what-is-a-black-hole). For a deeper look, read [the theory of relativity explained](/guides/theory-of-relativity-explained).

## Common mistakes

- **Thinking heavier objects fall faster.** Without air resistance, all objects fall with the same acceleration.
- **Forgetting the square.** Distance appears as \(r^2\), measured between centres, not surfaces.
- **Confusing \(G\) and \(g\).** \(G\) is a universal constant; \(g\) is the local acceleration at a particular place.
- **Saying there's no gravity in space.** There is; orbiting objects are in free fall.

## Who discovered gravity?

People always knew things fall, but [Galileo Galilei](/app/c/galileo-galilei) showed in the early 1600s, through experiments with balls rolling down ramps, that falling objects accelerate uniformly regardless of their weight. (The story that he dropped balls from the Leaning Tower of Pisa is probably a legend.) [Johannes Kepler](/app/c/johannes-kepler) described the shapes of planetary orbits. [Isaac Newton](/app/c/isaac-newton) united falling apples and orbiting planets in his law of universal gravitation, published in the *Principia* in 1687. Henry Cavendish first measured the strength of gravity between lab masses in 1798, which later gave a value for \(G\).

Ask AI portrayals of all three in our [Physics tutors](/app/explore?tag=Physics).

## Practise it with an AI tutor

> "Ask me how the gravitational force changes if I double one mass and triple the distance. Make me explain my reasoning."
>
> "Explain why astronauts float on the ISS, then check my understanding with three questions."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the gravitation chapter of OpenStax University Physics, using NIST's value of G. The worked examples were checked numerically, and the history follows standard accounts of Galileo, Kepler, Newton and Cavendish.",
  faq: [
    {
      q: "What is gravity in simple words?",
      a: "Gravity is the pull that every object with mass has on every other object. It keeps you on the ground and keeps planets in orbit.",
    },
    {
      q: "What is Newton's law of universal gravitation?",
      a: "F = Gm₁m₂/r². The gravitational force between two masses is proportional to their product and inversely proportional to the square of the distance between them.",
    },
    {
      q: "Why is gravity 9.8 m/s²?",
      a: "Because of Earth's mass and radius: g = GM/R² ≈ 9.8 m/s². Every object near the surface accelerates at this rate if air resistance is ignored.",
    },
    {
      q: "Is there gravity in space?",
      a: "Yes. Astronauts in orbit feel weightless because they are in continuous free fall around Earth, not because gravity is absent.",
    },
    {
      q: "What is the difference between mass and weight?",
      a: "Mass is the amount of matter (kg) and doesn't change. Weight is the force of gravity on that mass (newtons), W = mg, and depends on where you are.",
    },
    {
      q: "Who discovered gravity?",
      a: "Isaac Newton published the law of universal gravitation in 1687, building on Galileo's experiments and Kepler's laws. Einstein later explained gravity as curved spacetime in 1915.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 1: Gravitation",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    {
      label: "NIST: Newtonian constant of gravitation",
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?bg",
    },
    { label: "Britannica: Gravity", url: "https://www.britannica.com/science/gravity-physics" },
  ],
  related: ["keplers-laws", "theory-of-relativity-explained", "projectile-motion"],
};
