import type { Guide } from "./types";

export const whatIsImpulse: Guide = {
  slug: "what-is-impulse",
  kind: "explainer",
  title: "What Is Impulse in Physics? Formula, Units and Examples",
  seoTitle: "What Is Impulse in Physics? Formula, Units, Examples",
  description:
    "What is impulse in physics? The formula J = FΔt, why it equals the change in momentum, its unit (N·s), and worked examples of how to calculate impulse.",
  keyword: "what is impulse in physics",
  keywords: [
    "what is impulse in physics",
    "impulse formula",
    "how to calculate impulse",
    "unit for impulse",
    "impulse momentum theorem",
    "impulse definition physics",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "Impulse is the reason airbags work, why you bend your knees when you land and why a good tennis shot feels effortless. Here's what it is, how to calculate it and the one equation that links it to momentum.",
  body: String.raw`
## What is impulse? The short answer

**Impulse is the effect of a force acting over a period of time.** It is the force multiplied by how long the force acts:

\[ J = F\,\Delta t \]

Here \(J\) is impulse, \(F\) is the (average) force in newtons and \(\Delta t\) is the time the force acts, in seconds.

The big idea is that **impulse equals the change in momentum**:

\[ J = \Delta p = m v - m u \]

where \(m\) is mass, \(u\) is the starting velocity and \(v\) is the final velocity. This is called the **impulse–momentum theorem**. A large force for a short time and a small force for a long time can give exactly the same impulse, and so the same change in motion.

If momentum itself is new to you, read [what is momentum](/guides/what-is-momentum) first. It's a short step from there.

## The unit of impulse

Impulse is measured in **newton-seconds (N·s)**. Because impulse equals a change in momentum, it can also be written in momentum's unit, **kilogram-metres per second (kg·m/s)**. The two are identical:

\[ 1\ \text{N·s} = 1\ \text{kg·m/s}^2 \times \text{s} = 1\ \text{kg·m/s} \]

Like momentum, impulse is a **vector**: it points in the direction of the force. That's why signs matter in impulse problems. Pick a positive direction at the start and stick to it. (If the difference between vectors and scalars is fuzzy, see [scalar vs vector](/guides/scalar-vs-vector).)

## Where the formula comes from

Newton's second law in its original form says force equals the rate of change of momentum:

\[ F = \frac{\Delta p}{\Delta t} \]

Multiply both sides by \(\Delta t\) and you get \(F\,\Delta t = \Delta p\). That's the whole derivation. For a constant mass, \(\Delta p = m\,\Delta v = m a\,\Delta t\), which brings you back to the familiar \(F = ma\).

So impulse isn't a new law. It's Newton's second law written in a way that's handy whenever you know *how long* a force acts but not the acceleration, which is exactly the situation in collisions, kicks, catches and crashes.

## How to calculate impulse: three methods

Which formula you use depends on what the question gives you.

1. **You know the force and the time.** Use \(J = F\,\Delta t\).
2. **You know the mass and the velocities.** Use \(J = m(v - u)\). This is usually the easier route in collision problems.
3. **You have a force–time graph.** Impulse is the **area under the graph**. A real kick or bat hit doesn't have a constant force: it rises to a peak and falls. The area handles that automatically.

Once you have the impulse, you can work backwards to the average force: \(F_{\text{avg}} = J / \Delta t\).

## Worked example 1: a tennis ball rebounds

A 0.058 kg tennis ball arrives at a racket at 30 m/s and leaves at 40 m/s in the opposite direction. The ball is in contact with the strings for 0.005 s. Find the impulse and the average force.

1. Choose a sign convention: the direction the ball leaves is positive. So \(u = -30\ \text{m/s}\) and \(v = +40\ \text{m/s}\).
2. Impulse: \(J = m(v - u) = 0.058 \times (40 - (-30)) = 0.058 \times 70 = 4.06\ \text{N·s}\).
3. Average force: \(F = J / \Delta t = 4.06 / 0.005 = 812\ \text{N}\).

That's roughly the weight of an 83 kg person, delivered in five thousandths of a second. Notice the classic trap: if you forget the sign and use \(40 - 30\), you get an answer seven times too small.

## Worked example 2: area under a force–time graph

A footballer's kick is modelled as a triangle on a force–time graph: the force rises from 0 to a peak of 600 N and falls back to 0 over 0.02 s.

1. Impulse is the area of the triangle: \(J = \tfrac{1}{2} \times 600 \times 0.02 = 6\ \text{N·s}\).
2. If the ball has mass 0.45 kg and starts at rest, its final speed is \(v = J / m = 6 / 0.45 \approx 13.3\ \text{m/s}\).

## Worked example 3: why an egg survives a cushion

A 0.06 kg egg falls and hits the ground at 5 m/s. It stops, so its momentum change is \(0.06 \times 5 = 0.3\ \text{N·s}\), whatever it lands on.

- On concrete it stops in about 0.002 s: \(F = 0.3 / 0.002 = 150\ \text{N}\). It breaks.
- On a thick cushion it stops in about 0.1 s: \(F = 0.3 / 0.1 = 3\ \text{N}\). It survives.

Same impulse, fifty times smaller force. This is the single most useful idea in impulse problems.

## Impulse in real life

- **Airbags, seatbelts and crumple zones** stretch out the time it takes you to stop in a crash. Your momentum change is fixed by your mass and speed, so a longer \(\Delta t\) means a smaller force on your body.
- **Bending your knees** when you land from a jump does the same thing. Landing stiff-legged can multiply the force on your joints several times.
- **Follow-through** in tennis, golf and baseball keeps the bat or club in contact with the ball for longer, so the same swing delivers a bigger impulse and the ball leaves faster.
- **Catching a ball** with your hands moving back with it spreads the stop over more time, so it stings less.
- **Rockets** get their push from the impulse of the exhaust gas thrown backwards: thrust multiplied by burn time gives the rocket's change in momentum.

## Common mistakes

- **Ignoring direction.** When something bounces back, the velocity changes sign. The change in velocity is the sum of the two speeds, not the difference.
- **Mixing up impulse and force.** Impulse is force × time. A bigger impulse doesn't always mean a bigger force.
- **Forgetting to convert units.** Milliseconds must become seconds and grams must become kilograms before you calculate.
- **Using the peak force** from a graph instead of the area. The area is the impulse; the peak is just one moment.

## Practice problems

1. A constant force of 3 N acts on a trolley for 4 s. What impulse does it receive?
   **Answer:** \(J = F\Delta t = 3 \times 4 = 12\ \text{N·s}\).
2. A 0.45 kg football is kicked from rest to 25 m/s. The foot is in contact for 0.01 s. Find the impulse and the average force.
   **Answer:** \(J = 0.45 \times 25 = 11.25\ \text{N·s}\); \(F = 11.25 / 0.01 = 1{,}125\ \text{N}\).
3. A 70 kg person lands from a jump at 6 m/s. Find the average net force if they stop in 0.5 s with bent knees, and in 0.05 s with stiff legs.
   **Answer:** \(\Delta p = 70 \times 6 = 420\ \text{N·s}\). Bent knees: \(420 / 0.5 = 840\ \text{N}\). Stiff legs: \(420 / 0.05 = 8{,}400\ \text{N}\), ten times more.
4. A 1,000 kg car at 15 m/s hits a barrier and stops in 0.1 s. What impulse acts on it, and what is the average force?
   **Answer:** \(J = 1{,}000 \times 15 = 15{,}000\ \text{N·s}\); \(F = 15{,}000 / 0.1 = 150{,}000\ \text{N}\).

## Who came up with impulse?

The idea grew out of Isaac Newton's second law, which he stated in 1687 in terms of the change in "quantity of motion", what we now call momentum. Newton wrote that the change in motion is proportional to the force impressed, so force acting over time was built into mechanics from the start. You can ask an AI portrayal of [Isaac Newton](/app/c/isaac-newton) to walk you through his laws, or browse our other [Physics tutors](/app/explore?tag=Physics). For every formula on one page, see the free [physics formula sheet](/formula-sheets/physics-formula-sheet).

## Practise it with an AI tutor

> "Give me an impulse problem where the object bounces back, and check that I set the sign convention before I calculate."
>
> "Explain with impulse why crumple zones make cars safer, then ask me to explain it back."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the linear momentum chapter of OpenStax University Physics and checked against standard high school physics specifications. Every worked number was recalculated.",
  faq: [
    {
      q: "What is impulse in simple terms?",
      a: "Impulse is how much a force changes an object's motion. It's the force multiplied by the time the force acts, and it equals the object's change in momentum.",
    },
    {
      q: "What is the formula for impulse?",
      a: "J = FΔt (force × time), which also equals Δp = m(v − u), the change in momentum.",
    },
    {
      q: "What is the unit for impulse?",
      a: "The newton-second (N·s). It's the same as kg·m/s, the unit of momentum.",
    },
    {
      q: "Is impulse the same as momentum?",
      a: "Not quite. Momentum is how much motion an object has at one moment. Impulse is the change in that momentum caused by a force over time.",
    },
    {
      q: "Is impulse a vector or a scalar?",
      a: "A vector. It points in the direction of the force, so signs matter when objects bounce or reverse.",
    },
    {
      q: "How do you find impulse from a graph?",
      a: "On a force–time graph, impulse is the area under the curve. For a triangle, that's ½ × peak force × time.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 1: Impulse and collisions",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    { label: "Wikipedia: Impulse (physics)", url: "https://en.wikipedia.org/wiki/Impulse_(physics)" },
    {
      label: "Khan Academy: Impacts and linear momentum",
      url: "https://www.khanacademy.org/science/physics/linear-momentum",
    },
  ],
  related: ["what-is-momentum", "free-body-diagrams", "physics-formulas", "scalar-vs-vector"],
};
