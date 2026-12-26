import type { Guide } from "./types";

export const theoryOfRelativityExplained: Guide = {
  slug: "theory-of-relativity-explained",
  kind: "explainer",
  title: "The Theory of Relativity Explained Simply",
  seoTitle: "Theory of Relativity Explained Simply (Special & General)",
  description:
    "The theory of relativity explained in plain English: special relativity, time dilation, E = mc², general relativity and curved spacetime, with a worked example.",
  keyword: "theory of relativity explained",
  keywords: [
    "theory of relativity explained",
    "special relativity explained",
    "general relativity explained",
    "time dilation",
    "e=mc2 explained",
    "einstein theory of relativity",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Einstein's relativity is really two theories. One says the speed of light is the same for everyone; the other says gravity is the shape of spacetime. Here's what each means, without the jargon.",
  body: String.raw`
## The theory of relativity in one paragraph

Albert Einstein's **theory of relativity** is two linked theories. **Special relativity** (1905) says the laws of physics, and the speed of light, are the same for everyone moving at a constant velocity. The surprising consequence is that time and space are not absolute: moving clocks run slow and moving objects shrink along their direction of motion. **General relativity** (1915) extends this to gravity: mass and energy curve spacetime, and objects moving through curved spacetime follow what we experience as gravitational attraction.

## The puzzle that started it

By the late 1800s, James Clerk Maxwell's equations predicted that light travels at a fixed speed, \(c \approx 3.00 \times 10^8\ \text{m/s}\). But fixed relative to what? If you chase a light beam, shouldn't it seem slower? Experiments, most famously by Michelson and Morley in 1887, found no change: light's speed came out the same however the apparatus was moving.

Einstein took this at face value. He built special relativity on two postulates:

1. The laws of physics are the same in every inertial (non-accelerating) frame.
2. The speed of light in a vacuum is the same for all observers.

If the speed of light can't change, something else has to give. That something is time and distance.

## Special relativity: time dilation and length contraction

Both effects are controlled by the **Lorentz factor**:

\[ \gamma = \frac{1}{\sqrt{1 - v^2/c^2}} \]

At everyday speeds \(\gamma\) is almost exactly 1, which is why we never notice relativity. Near the speed of light it grows without limit.

- **Time dilation:** a clock moving at speed \(v\) ticks slower by a factor of \(\gamma\), as measured by someone it's passing. \(\Delta t = \gamma\,\Delta t_0\).
- **Length contraction:** a moving object is shorter along its direction of motion by a factor of \(\gamma\). \(L = L_0 / \gamma\).
- **Mass–energy equivalence:** mass is a form of energy, \(E = mc^2\).

## Worked example: a trip at 80% of light speed

A spaceship travels at \(v = 0.8c\) to a star 8 light-years away, as measured from Earth.

1. **Lorentz factor:** \(\gamma = 1/\sqrt{1 - 0.8^2} = 1/\sqrt{0.36} = 1/0.6 \approx 1.667\).
2. **Time on Earth's clocks:** \(8 \text{ light-years} / 0.8c = 10\) years.
3. **Time on the ship's clock:** \(10 / 1.667 = 6\) years. The crew age 6 years; people on Earth age 10.
4. **Distance the crew measure:** \(8 / 1.667 = 4.8\) light-years. At \(0.8c\), that takes them 6 years, so both pictures agree.

And for \(E = mc^2\): converting just 1 gram of mass entirely into energy releases \(0.001 \times (3.00 \times 10^8)^2 \approx 9 \times 10^{13}\) joules, roughly the energy of a 20-kiloton explosion.

## General relativity: gravity as curved spacetime

Special relativity covers constant velocity. Einstein spent ten more years including acceleration and gravity. His starting insight, the **equivalence principle**, is that you can't tell the difference between standing still in a gravitational field and accelerating in empty space. In a closed lift, both feel the same.

From that he concluded that gravity isn't a force in the usual sense. Mass and energy **curve spacetime**, and freely falling objects follow the straightest possible paths through it. The physicist John Wheeler summed it up: "Spacetime tells matter how to move; matter tells spacetime how to curve."

General relativity made predictions Newton's gravity couldn't:

- **Light bends around the Sun.** Confirmed during the 1919 solar eclipse by expeditions led by Arthur Eddington.
- **Mercury's orbit precesses** by an extra amount that had puzzled astronomers for decades.
- **Clocks run slower in stronger gravity.** GPS satellites have to correct for both special and general relativity; without the corrections, positions would drift by kilometres a day.
- **Gravitational waves.** Ripples in spacetime, first detected directly by LIGO in 2015.
- **Black holes**, regions where spacetime curves so much that not even light escapes.

## Common misconceptions

- **"Everything is relative."** The theory is really about what's *invariant*: the speed of light and the laws of physics are the same for everyone.
- **"Time dilation is just a clock error."** It's real. Atomic clocks flown on aircraft and particles called muons, which live longer when moving fast, confirm it.
- **"Nothing can go faster than light, so the universe can't expand faster."** The speed limit applies to objects moving through space, not to space itself expanding.
- **"E = mc² is about atomic bombs."** It applies to all energy: a hot cup of tea has very slightly more mass than a cold one.

## Where relativity came from

Relativity rests on earlier work. **Galileo** first argued that motion is relative: you can't tell whether a smoothly sailing ship is moving without looking outside. **Isaac Newton** built mechanics on absolute space and time, which worked superbly for two centuries. **James Clerk Maxwell's** electromagnetism, with its fixed speed of light, created the tension Einstein resolved. Hendrik Lorentz and Henri Poincaré had worked out much of the mathematics before 1905; Einstein's step was to reinterpret it as a new picture of space and time.

Sippa doesn't have an Einstein tutor, but you can ask AI portrayals of [Galileo, Newton and Maxwell](/app/explore?tag=Physics) about the ideas he built on, and about what they would have made of his conclusions.

## Practise it with an AI tutor

> "Explain time dilation with the twin paradox, then ask me why the travelling twin is the younger one."
>
> "Give me a Lorentz factor problem at 0.6c and let me work it out. Correct me only if I get stuck."
>
> "What's the difference between special and general relativity? Quiz me with three questions afterwards."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the treatment of relativity in OpenStax University Physics, Volume 3, and standard histories of physics. The worked example was recalculated with a script.",
  faq: [
    {
      q: "What is the theory of relativity in simple terms?",
      a: "Special relativity says the speed of light is the same for everyone, which makes time and distance depend on how you move. General relativity says gravity is the curving of spacetime by mass and energy.",
    },
    {
      q: "What is the difference between special and general relativity?",
      a: "Special relativity (1905) covers motion at constant velocity with no gravity. General relativity (1915) includes acceleration and explains gravity as curved spacetime.",
    },
    {
      q: "What does E = mc² mean?",
      a: "Mass is a form of energy. A small amount of mass corresponds to a huge amount of energy, because c² is so large.",
    },
    {
      q: "Is time dilation real?",
      a: "Yes. It has been measured with atomic clocks on aircraft and satellites, and in fast-moving particles such as muons. GPS must correct for it.",
    },
    {
      q: "Why can't anything go faster than light?",
      a: "As an object with mass approaches light speed, the energy needed to accelerate it further grows without limit, so it can never reach c.",
    },
    {
      q: "Did Einstein prove Newton wrong?",
      a: "He showed Newton's laws are an approximation that works extremely well at everyday speeds and gravity, but breaks down near light speed or in very strong gravity.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics, Volume 3: Relativity",
      url: "https://openstax.org/details/books/university-physics-volume-3",
    },
    { label: "Special relativity (Wikipedia)", url: "https://en.wikipedia.org/wiki/Special_relativity" },
    { label: "General relativity (Wikipedia)", url: "https://en.wikipedia.org/wiki/General_relativity" },
    { label: "Theory of relativity (Britannica)", url: "https://www.britannica.com/science/relativity" },
  ],
  related: ["physics-formulas", "famous-physicists", "plancks-constant"],
};
