import type { Guide } from "./types";

export const whatIsABlackHole: Guide = {
  slug: "what-is-a-black-hole",
  kind: "explainer",
  title: "What Is a Black Hole? How They Form, Size and Evidence",
  seoTitle: "What Is a Black Hole? Simple Explanation and Evidence",
  description:
    "What is a black hole? How black holes form, the event horizon, the Schwarzschild radius with a worked example, types of black holes and how we know they exist.",
  keyword: "what is a black hole",
  keywords: [
    "what is a black hole",
    "how do black holes form",
    "event horizon",
    "schwarzschild radius",
    "black hole definition",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "A black hole is where gravity wins completely. Here's how they form, how big they are, what happens at the edge and how astronomers finally saw one.",
  body: String.raw`
## What is a black hole?

Black holes sound like science fiction, but astronomers have now photographed two of them, heard dozens of them collide, and watched stars whip around one at the centre of our galaxy.

**A black hole is a region of space where gravity is so strong that nothing, not even light, can escape from inside it.** Its boundary is called the **event horizon**.

A black hole isn't a hole, and it isn't a cosmic vacuum cleaner. It's an extremely dense concentration of mass. From a distance, it pulls on things exactly as any other object of the same mass would.

## The intuition: escape speed

Throw a ball upward and it falls back. Throw it faster and it goes higher. Throw it at about 11.2 km/s from Earth's surface (ignoring air resistance) and it never comes back: that's Earth's **escape velocity**.

Escape velocity depends on how much mass is packed into how small a space. Squeeze the Earth smaller and smaller while keeping its mass, and the escape velocity at its surface rises. Squeeze it enough and the escape velocity exceeds the speed of light. Since nothing can travel faster than light, nothing can get out. You've made a black hole.

## How black holes form

Most known black holes form from the deaths of massive stars. A star shines by fusing light elements into heavier ones in its core, and the outward pressure from that energy balances its gravity. When a star many times more massive than the Sun runs out of fuel, the balance fails:

1. The core collapses under its own [gravity](/guides/what-is-gravity) in under a second.
2. The outer layers may be blasted away in a supernova explosion.
3. If the remaining core is heavy enough (roughly three or more Suns' worth), no known force can stop the collapse, and a black hole forms.

Supermassive black holes, millions to billions of times the Sun's mass, sit at the centres of most large galaxies. How they grew so big so early in the universe's history is still an open research question.

## The Schwarzschild radius

General relativity gives the size of the event horizon for a non-rotating black hole of mass \(M\):

\[ r_s = \frac{2GM}{c^2} \]

where \(G \approx 6.674 \times 10^{-11}\ \text{N·m}^2/\text{kg}^2\) is the gravitational constant and \(c \approx 3.00 \times 10^8\ \text{m/s}\) is the speed of light.

### Worked example: squeezing the Sun

How small would the Sun (mass \(1.989 \times 10^{30}\ \text{kg}\)) have to be to become a black hole?

\[ r_s = \frac{2 (6.674 \times 10^{-11})(1.989 \times 10^{30})}{(2.998 \times 10^8)^2} \approx 2{,}950\ \text{m} \]

About 3 km in radius, compared with the Sun's real radius of about 696,000 km. For the Earth, the answer is about 9 mm: roughly the size of a marble.

The radius scales directly with mass, so Sagittarius A\*, the black hole at the centre of the Milky Way at about 4 million solar masses, has a Schwarzschild radius of roughly 12 million km. That's less than a tenth of the Earth–Sun distance.

## What happens near a black hole?

- **Time slows down.** To a distant observer, a clock falling towards the event horizon appears to tick more and more slowly. This is gravitational time dilation, predicted by [the theory of relativity](/guides/theory-of-relativity-explained).
- **Spaghettification.** The pull on your feet would be much stronger than on your head, stretching you out. Near a small black hole this would happen before you reached the horizon; near a supermassive one you could cross the horizon intact.
- **The singularity.** General relativity predicts that the mass collapses to a point of infinite density at the centre. Most physicists expect a future theory of quantum gravity to replace that prediction.
- **Hawking radiation.** In 1974 Stephen Hawking showed that quantum effects should make black holes emit faint radiation and very slowly lose mass. It has not yet been observed.

## Types of black holes

| Type | Mass | Example |
|---|---|---|
| Stellar-mass | about 3 to 100 Suns | Cygnus X-1 |
| Intermediate | hundreds to hundreds of thousands of Suns | candidates only, still debated |
| Supermassive | millions to billions of Suns | Sagittarius A\*, M87\* |

## How do we know black holes exist?

You can't see a black hole directly, but you can see what it does to its surroundings:

- **Orbiting stars.** For decades, teams led by Reinhard Genzel and Andrea Ghez tracked stars orbiting an invisible, compact object at the Milky Way's centre. They shared the 2020 Nobel Prize in Physics with Roger Penrose, who showed that black hole formation is a robust prediction of general relativity.
- **Gravitational waves.** In 2015 the LIGO detectors recorded ripples in spacetime from two black holes merging over a billion light-years away. The detection was announced in 2016 and won the 2017 Nobel Prize.
- **Images.** The Event Horizon Telescope released the first image of a black hole's shadow, in galaxy M87, in 2019, and an image of Sagittarius A\* in 2022.
- **X-rays.** Gas spiralling into black holes heats up to millions of degrees and glows in X-rays.

## Common mistakes

- **"Black holes suck everything in."** At a safe distance, a black hole's gravity is the same as any object of equal mass. If the Sun became a black hole, Earth's orbit wouldn't change.
- **"The event horizon is a solid surface."** It's a boundary of no return, not a physical surface.
- **"Black holes are holes."** They're extremely dense objects.

## A short history

In 1783 the English clergyman John Michell suggested that a star massive enough could have an escape velocity greater than light, making it a "dark star". In 1916 Karl Schwarzschild found the first exact solution of Einstein's equations describing such an object. The name "black hole" was popularised by physicist John Wheeler in 1967.

The gravity behind it all starts with [Isaac Newton](/app/c/isaac-newton), whom you can question in our [Physics tutors](/app/explore?tag=Physics).

## Practise it with an AI tutor

> "Have me calculate the Schwarzschild radius of a 10-solar-mass black hole step by step, checking my units."
>
> "Explain why the Earth's orbit wouldn't change if the Sun became a black hole, then ask me to explain it back."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from OpenStax Astronomy and NASA's black hole resources, using NIST's values of G and c. The Schwarzschild radius examples were checked numerically, and the Nobel and observation dates come from nobelprize.org and Britannica.",
  faq: [
    {
      q: "What is a black hole in simple terms?",
      a: "A black hole is a place where gravity is so strong that nothing, not even light, can escape. It forms when a lot of mass is squeezed into a tiny space.",
    },
    {
      q: "How are black holes formed?",
      a: "Most stellar black holes form when a very massive star runs out of fuel and its core collapses under its own gravity, often in a supernova.",
    },
    {
      q: "What is an event horizon?",
      a: "The event horizon is the boundary around a black hole beyond which nothing can escape. Its radius for a non-rotating black hole is the Schwarzschild radius, r = 2GM/c².",
    },
    {
      q: "What would happen if you fell into a black hole?",
      a: "Tidal forces would stretch you (spaghettification). Near a small black hole this happens before the horizon; near a supermassive one you could cross the horizon before being stretched.",
    },
    {
      q: "Has anyone seen a black hole?",
      a: "Yes, indirectly. The Event Horizon Telescope imaged the shadow of the black hole in galaxy M87 in 2019 and of Sagittarius A* in 2022.",
    },
    {
      q: "Is there a black hole in the Milky Way?",
      a: "Yes. Sagittarius A*, about 4 million times the Sun's mass, sits at the centre of our galaxy, roughly 26,000 light-years away.",
    },
  ],
  sources: [
    { label: "NASA Science: Black holes", url: "https://science.nasa.gov/universe/black-holes/" },
    { label: "OpenStax Astronomy 2e", url: "https://openstax.org/details/books/astronomy-2e" },
    { label: "Nobel Prize in Physics 2020", url: "https://www.nobelprize.org/prizes/physics/2020/summary/" },
    { label: "Britannica: Black hole", url: "https://www.britannica.com/science/black-hole" },
  ],
  related: ["what-is-gravity", "theory-of-relativity-explained", "famous-physicists"],
};
