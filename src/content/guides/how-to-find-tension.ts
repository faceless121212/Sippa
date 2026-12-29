import type { Guide } from "./types";

export const howToFindTension: Guide = {
  slug: "how-to-find-tension",
  kind: "howto",
  title: "How to Find Tension in Physics (With Worked Examples)",
  seoTitle: "How to Find Tension in Physics: Formulas and Examples",
  description:
    "How to find tension in physics, step by step: hanging masses, lifts, connected blocks, Atwood machines and angled ropes, with formulas and worked examples.",
  keyword: "how to find tension in physics",
  keywords: [
    "how to find tension in physics",
    "how to calculate tension physics",
    "tension formula",
    "tension in a rope",
    "atwood machine tension",
    "tension at an angle",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "Tension problems look different every time: a hanging sign, a lift, two blocks and a pulley. But they all fall to the same three-step method. Here it is, with every common setup worked through.",
  body: String.raw`
## What is tension?

**Tension is the pulling force a rope, string, cable or chain exerts on whatever it's attached to.** It always pulls *along* the rope and *away* from the object. A rope can only pull; it can never push.

Tension is a force, so it's measured in **newtons (N)** and it has a direction. In most textbook problems the rope is assumed to be light (massless) and unstretchable, which means two useful things:

- the tension is the **same all along the rope**, and
- objects tied together by the rope have the **same acceleration**.

There's no single "tension formula". Instead, you find tension the same way you find any unknown force: with a free-body diagram and Newton's second law.

## The three-step method

1. **Draw a free-body diagram** for one object. Show every force on it: weight \(mg\) downwards, tension along the rope, normal force, friction, any applied force. (New to these? See [free-body diagrams](/guides/free-body-diagrams).)
2. **Choose a positive direction**, ideally the direction the object accelerates.
3. **Apply Newton's second law** along that direction, \(\Sigma F = ma\), and solve for \(T\). If there are two unknowns (often \(T\) and \(a\)), write the equation for a second object too and solve them together.

We'll use \(g = 9.8\ \text{m/s}^2\) throughout.

## Case 1: a mass hanging at rest

A 5 kg lamp hangs from a cord, not moving. The forces are tension upwards and weight downwards. The acceleration is zero, so they balance:

\[ T - mg = 0 \quad\Rightarrow\quad T = mg = 5 \times 9.8 = 49\ \text{N} \]

The same answer holds if the lamp moves up or down at a **constant** speed: zero acceleration means the forces still balance.

## Case 2: a mass accelerating up or down (the lift problem)

The 5 kg mass now hangs from the ceiling of a lift.

**Lift accelerating upwards at 2 m/s².** Take up as positive:

\[ T - mg = ma \quad\Rightarrow\quad T = m(g + a) = 5 \times (9.8 + 2) = 59\ \text{N} \]

**Lift accelerating downwards at 2 m/s².** Take down as positive:

\[ mg - T = ma \quad\Rightarrow\quad T = m(g - a) = 5 \times (9.8 - 2) = 39\ \text{N} \]

The general rule: \(T = m(g + a)\) when accelerating up and \(T = m(g - a)\) when accelerating down. In free fall (\(a = g\)) the tension drops to zero, which is why astronauts in orbit feel weightless.

## Case 3: two blocks pulled across a table

A 30 N force pulls a 4 kg block across a frictionless table. A string connects it to a 2 kg block behind it. Find the acceleration and the tension in the string.

1. Treat both blocks as one system to get the acceleration. The tension is internal, so it cancels: \(a = \dfrac{F}{m_1 + m_2} = \dfrac{30}{6} = 5\ \text{m/s}^2\).
2. Now look at the rear block alone. The only horizontal force on it is the tension: \(T = m_2 a = 2 \times 5 = 10\ \text{N}\).

Check with the front block: \(30 - T = 4 \times 5\), so \(T = 10\ \text{N}\). It matches.

## Case 4: a block on a table pulled by a hanging mass

A 4 kg block sits on a frictionless table. A string runs over a pulley at the edge to a 1 kg mass hanging over the side.

1. **Hanging mass** (down is positive): \(m_2 g - T = m_2 a\).
2. **Block on the table** (towards the pulley is positive): \(T = m_1 a\).
3. Add the equations to remove \(T\): \(m_2 g = (m_1 + m_2) a\), so \(a = \dfrac{1 \times 9.8}{5} = 1.96\ \text{m/s}^2\).
4. Then \(T = m_1 a = 4 \times 1.96 = 7.84\ \text{N}\).

Notice that \(T\) is **less** than the hanging mass's weight (9.8 N). If it were equal, the hanging mass wouldn't accelerate.

## Case 5: the Atwood machine

Two masses, \(m_1 = 5\ \text{kg}\) and \(m_2 = 3\ \text{kg}\), hang on either side of a frictionless pulley. The heavier one goes down.

1. **Heavier mass** (down positive): \(m_1 g - T = m_1 a\).
2. **Lighter mass** (up positive): \(T - m_2 g = m_2 a\).
3. Add them: \((m_1 - m_2) g = (m_1 + m_2) a\), so
   \[ a = \frac{(m_1 - m_2)\,g}{m_1 + m_2} = \frac{2 \times 9.8}{8} = 2.45\ \text{m/s}^2 \]
4. Substitute back: \(T = m_2 (g + a) = 3 \times (9.8 + 2.45) = 36.75\ \text{N}\).

There's also a neat formula you can use to check:

\[ T = \frac{2 m_1 m_2\, g}{m_1 + m_2} = \frac{2 \times 5 \times 3 \times 9.8}{8} = 36.75\ \text{N} \]

The tension always lands between the two weights (29.4 N and 49 N here), which is a quick sanity check.

## Case 6: ropes at an angle

A 10 kg sign hangs from two ropes, each making the same angle \(\theta\) **above the horizontal**. The sign is at rest.

Split each tension into components. The horizontal parts cancel each other. The vertical parts hold up the weight:

\[ 2T\sin\theta = mg \quad\Rightarrow\quad T = \frac{mg}{2\sin\theta} \]

- With ropes at \(60^\circ\): \(T = \dfrac{98}{2 \times 0.866} \approx 56.6\ \text{N}\).
- With ropes at \(30^\circ\): \(T = \dfrac{98}{2 \times 0.5} = 98\ \text{N}\).

The flatter the ropes, the bigger the tension. As the angle approaches zero, the tension heads towards infinity, which is why you can never pull a washing line perfectly straight. If the ropes have different angles, write separate horizontal and vertical equations and solve them together.

## Case 7: tension in circular motion

A 0.5 kg ball on a string is swung in a horizontal circle of radius 0.6 m on a frictionless table at 3 m/s. The tension provides the centripetal force:

\[ T = \frac{m v^2}{r} = \frac{0.5 \times 3^2}{0.6} = 7.5\ \text{N} \]

## Common mistakes

- **Assuming tension equals weight.** That's only true when the object isn't accelerating.
- **Drawing tension pushing.** Ropes only pull, always away from the object along the rope.
- **Mixing up angles.** Check whether the angle is measured from the horizontal or the vertical before choosing sine or cosine.
- **Using one free-body diagram for a two-object problem.** Each object gets its own equation.
- **Inconsistent signs.** Choose "positive" in the direction each object accelerates, and keep it.

## Practice problems

1. A 12 kg mass hangs at rest from a rope. What is the tension?
   **Answer:** \(T = mg = 12 \times 9.8 = 117.6\ \text{N}\).
2. A 10 kg box hangs in a lift that accelerates downwards at 1.8 m/s². Find the tension.
   **Answer:** \(T = m(g - a) = 10 \times (9.8 - 1.8) = 80\ \text{N}\).
3. An Atwood machine has masses of 6 kg and 4 kg. Find the acceleration and the tension.
   **Answer:** \(a = \dfrac{2 \times 9.8}{10} = 1.96\ \text{m/s}^2\); \(T = \dfrac{2 \times 6 \times 4 \times 9.8}{10} = 47.04\ \text{N}\).
4. A 2 kg picture hangs from two wires, each at \(45^\circ\) above the horizontal. Find the tension in each wire.
   **Answer:** \(T = \dfrac{2 \times 9.8}{2 \sin 45^\circ} = \dfrac{19.6}{1.414} \approx 13.9\ \text{N}\).

## Practise it with an AI tutor

Every tension problem is really a Newton's laws problem, so it's worth practising with [Isaac Newton](/app/c/isaac-newton) himself, or one of our other [Physics tutors](/app/explore?tag=Physics). For the other mechanics equations in one place, see the free [physics formula sheet](/formula-sheets/physics-formula-sheet).

> "Give me an Atwood machine problem and make me draw both free-body diagrams before I write any equations."
>
> "Quiz me on ropes at angles: change the angle each time and ask me to predict whether the tension goes up or down before I calculate."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the Newton's laws chapters of OpenStax University Physics and standard high school physics specifications. Every worked example was recalculated with g = 9.8 m/s² and checked against both objects' equations.",
  faq: [
    {
      q: "What is the formula for tension?",
      a: "There isn't one formula for every case. For a mass hanging at rest, T = mg. If it accelerates, T = m(g + a) going up or m(g − a) going down. Otherwise, draw a free-body diagram and use ΣF = ma.",
    },
    {
      q: "How do you find tension in a rope with two masses?",
      a: "Write Newton's second law for each mass separately, add the equations to find the acceleration, then substitute back to find the tension.",
    },
    {
      q: "Is tension the same throughout a rope?",
      a: "For a light (massless) rope over frictionless pulleys, yes. Real heavy ropes have more tension near the top because they also hold up their own weight.",
    },
    {
      q: "Why does tension increase when the rope angle gets smaller?",
      a: "Only the vertical part of the tension holds up the weight. A flatter rope has a smaller vertical part, so the total tension has to be bigger to give the same upward force.",
    },
    {
      q: "Can tension be greater than the weight?",
      a: "Yes. When a hanging object accelerates upwards, or when ropes hang at shallow angles, the tension can be larger than the weight.",
    },
    {
      q: "What unit is tension measured in?",
      a: "Newtons (N), like every other force.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 1: Applications of Newton's laws",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    {
      label: "Khan Academy: Forces and Newton's laws",
      url: "https://www.khanacademy.org/science/physics/forces-newtons-laws",
    },
    { label: "Wikipedia: Tension (physics)", url: "https://en.wikipedia.org/wiki/Tension_(physics)" },
  ],
  related: ["free-body-diagrams", "physics-formulas", "work-and-power-physics", "scalar-vs-vector"],
};
