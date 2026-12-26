import type { Guide } from "./types";

export const whatIsMomentum: Guide = {
  slug: "what-is-momentum",
  kind: "explainer",
  title: "What Is Momentum? Formula, Conservation and Examples",
  seoTitle: "What Is Momentum? Formula, Units and Conservation",
  description:
    "What is momentum in physics? The formula p = mv, units, impulse, the law of conservation of momentum, and a worked collision example explained simply.",
  keyword: "what is momentum",
  keywords: [
    "what is momentum",
    "momentum formula",
    "momentum physics",
    "conservation of momentum",
    "impulse",
    "units of momentum",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Momentum explains why a truck is harder to stop than a bike, why guns recoil and why airbags save lives. Here's the idea, the formula and the conservation law behind it.",
  body: String.raw`
## What is momentum?

**Momentum is the quantity of motion an object has: its mass multiplied by its velocity.**

\[ p = mv \]

Here \(p\) is momentum, \(m\) is mass in kilograms and \(v\) is velocity in metres per second. So momentum is measured in kilogram-metres per second (kg·m/s), which is the same as newton-seconds (N·s).

Because velocity has a direction, momentum is a [vector](/guides/what-is-a-vector): it has a direction too. A ball moving left has negative momentum if you've chosen right as positive.

## The intuition: hard to stop

Momentum tells you how hard something is to stop. A slow lorry and a fast cricket ball can both be dangerous: the lorry has a huge mass, the ball has a high speed. A bicycle at 5 m/s is easy to stop. A loaded truck at the same speed is not.

Two things increase momentum: more mass or more speed. And they count equally. Double the mass *or* double the speed, and momentum doubles.

## Impulse: how momentum changes

To change an object's momentum you need a force acting for some time. That product is called **impulse**:

\[ J = F\Delta t = \Delta p \]

This is actually how Newton wrote his second law: force equals the rate of change of momentum, \(F = \dfrac{\Delta p}{\Delta t}\). For a constant mass, it becomes the familiar \(F = ma\).

The impulse idea explains a lot of safety engineering. Airbags, crumple zones, crash mats and bending your knees when you land all **increase the stopping time** \(\Delta t\). The momentum change is fixed, so a longer time means a smaller force on your body.

## Conservation of momentum

**When no outside force acts, the total momentum of a system stays the same.** In a collision or explosion, momentum just moves between the objects involved:

\[ m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2 \]

This follows from Newton's third law. In a collision, the two objects push on each other with equal and opposite forces for the same length of time, so they get equal and opposite impulses. Whatever momentum one loses, the other gains.

That's why a rifle recoils. Before firing, the total momentum is zero. Afterwards the bullet moves forward fast, so the rifle must move backward, more slowly because it's heavier, to keep the total at zero. Rockets work the same way: they throw exhaust backward, and the rocket gains momentum forward.

## Worked example: two carts collide

A 2 kg cart rolling at 3 m/s hits a stationary 1 kg cart, and they stick together. How fast do they move afterwards?

1. Momentum before: \(p = 2 \times 3 + 1 \times 0 = 6\ \text{kg·m/s}\).
2. After the collision the carts move together with combined mass 3 kg: \(3v = 6\).
3. So \(v = 2\ \text{m/s}\), in the original direction.

**What about energy?** Kinetic energy before: \(\tfrac{1}{2}(2)(3^2) = 9\ \text{J}\). After: \(\tfrac{1}{2}(3)(2^2) = 6\ \text{J}\). Three joules have become heat, sound and bent metal. Momentum is conserved, but kinetic energy isn't. This is an **inelastic** collision. In a perfectly **elastic** collision, like idealised billiard balls, both momentum and kinetic energy are conserved.

A quick real-world number: a 0.145 kg baseball at 40 m/s (about 90 mph) has \(p = 0.145 \times 40 = 5.8\ \text{kg·m/s}\).

## Momentum vs kinetic energy

Both depend on mass and speed, which makes them easy to confuse:

| | Momentum | Kinetic energy |
|---|---|---|
| Formula | \(p = mv\) | \(KE = \tfrac{1}{2}mv^2\) |
| Type | vector (has direction) | scalar (no direction) |
| Units | kg·m/s | joules |
| Conserved in collisions? | always, if no external force | only in elastic collisions |

## Common mistakes

- **Ignoring direction.** If two objects move toward each other, one velocity must be negative.
- **Assuming kinetic energy is conserved** in every collision. Only momentum is guaranteed.
- **Forgetting external forces.** Conservation only holds when outside forces such as friction are negligible during the collision.
- **Using speed instead of velocity** in the conservation equation.

## Who discovered momentum?

René Descartes proposed in 1644 that the total "quantity of motion" in the universe is conserved, though he treated it without direction. Christiaan Huygens and John Wallis corrected this in the 1660s by including direction, and studied collisions carefully. Newton then built momentum into his laws in 1687. A famous debate followed with Leibniz, who argued that \(mv^2\) (his *vis viva*, related to kinetic [energy](/guides/what-is-energy)) was the "true" measure of motion. Both quantities turned out to matter.

Ask an AI portrayal of Newton or Leibniz to argue their side in our [Physics tutors](/app/explore?tag=Physics).

## Momentum in real life

Many safety designs exist to change momentum gently:

- **Airbags and crumple zones** increase the time a crash takes. The impulse needed to stop you is fixed (your mass times your speed), so a longer stopping time means a smaller force, since \(F = \Delta p / \Delta t\).
- **Catching a ball** with your hands moving backwards does the same thing, spreading the change in momentum over more time so it stings less.
- **Rockets** work by conservation of momentum. They push exhaust gas backwards at high speed and gain the same momentum forwards. No air is needed to "push against", which is why rockets work in space.
- **Recoil** in guns and cannons is momentum conservation too: bullet and rifle start at rest, so their momenta afterwards must cancel.

## Practice problems

1. A 0.15 kg ball moves at 40 m/s. What is its momentum?
   **Answer:** \(p = mv = 0.15 \times 40 = 6\ \text{kg·m/s}\).
2. A 1,200 kg car speeds up from rest to 20 m/s in 8 s. What impulse acts on it, and what is the average force?
   **Answer:** Impulse \(= \Delta p = 1{,}200 \times 20 = 24{,}000\ \text{N·s}\). Average force \(= 24{,}000 / 8 = 3{,}000\ \text{N}\).
3. Two skaters, 60 kg and 40 kg, stand still and push apart. The 40 kg skater moves off at 3 m/s. How fast does the 60 kg skater move?
   **Answer:** Total momentum stays zero: \(60v = 40 \times 3\), so \(v = 2\ \text{m/s}\) in the opposite direction.
4. A 4 kg rifle fires a 0.010 kg bullet at 400 m/s. What is the rifle's recoil speed?
   **Answer:** \(4v = 0.010 \times 400 = 4\), so \(v = 1\ \text{m/s}\) backwards.

## Practise it with an AI tutor

> "Give me a collision problem where the objects move in opposite directions. Make me set the sign convention before I calculate."
>
> "Explain why airbags reduce injuries using impulse, then ask me to explain it back in my own words."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the linear momentum chapter of OpenStax University Physics. The collision example was checked numerically, and the history follows standard accounts of Descartes, Huygens, Wallis and Newton.",
  faq: [
    {
      q: "What is momentum in simple words?",
      a: "Momentum is how much motion something has: its mass times its velocity. The more momentum, the harder it is to stop.",
    },
    {
      q: "What is the formula for momentum?",
      a: "p = mv: momentum equals mass times velocity. It's measured in kg·m/s.",
    },
    {
      q: "What is the law of conservation of momentum?",
      a: "If no external force acts on a system, its total momentum stays constant. In collisions, momentum lost by one object is gained by the other.",
    },
    {
      q: "What is impulse in physics?",
      a: "Impulse is force multiplied by the time it acts, J = FΔt. It equals the change in momentum.",
    },
    {
      q: "Is momentum a vector?",
      a: "Yes. Momentum has the same direction as velocity, so direction and signs matter in calculations.",
    },
    {
      q: "What is the difference between momentum and inertia?",
      a: "Inertia is an object's resistance to changes in motion and depends only on mass. Momentum depends on both mass and velocity; a stationary object has inertia but zero momentum.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 1: Linear momentum and collisions",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    { label: "Britannica: Momentum", url: "https://www.britannica.com/science/momentum" },
    {
      label: "Khan Academy: Impacts and linear momentum",
      url: "https://www.khanacademy.org/science/physics/linear-momentum",
    },
  ],
  related: ["what-is-energy", "physics-formulas", "free-body-diagrams"],
};
