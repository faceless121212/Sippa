import type { Guide } from "./types";

export const workAndPowerPhysics: Guide = {
  slug: "work-and-power-physics",
  kind: "explainer",
  title: "What Is Work in Physics? Work and Power Formulas Explained",
  seoTitle: "What Is Work in Physics? Work and Power Formulas",
  description:
    "What is work in physics? The work formula W = Fd cos θ, how to calculate work, when work is zero or negative, and the formula for power, with worked examples.",
  keyword: "what is work in physics",
  keywords: [
    "what is work in physics",
    "work in physics formula",
    "how to calculate work in physics",
    "formula for power in physics",
    "work energy theorem",
    "unit of work",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "In everyday life, holding a heavy bag for an hour is hard work. In physics, it's no work at all. Here's what physicists mean by work and power, the formulas, and how to use them.",
  body: String.raw`
## What is work in physics? The short answer

**In physics, work is done when a force moves something in the direction of the force.** It's the amount of energy transferred by that force:

\[ W = F d \]

Here \(W\) is work in joules, \(F\) is the force in newtons and \(d\) is the distance moved, in metres, **along the direction of the force**.

If the force acts at an angle \(\theta\) to the direction of motion, only the part of the force along the motion counts:

\[ W = F d \cos\theta \]

That cosine is the most important detail in this whole topic. It explains why some forces do lots of work, some do none and some do negative work.

## The unit of work: the joule

Work is measured in **joules (J)**. One joule is the work done when a force of one newton moves something one metre:

\[ 1\ \text{J} = 1\ \text{N} \times 1\ \text{m} = 1\ \text{N·m} \]

Work and [energy](/guides/what-is-energy) share the same unit because work *is* energy on the move: when you do work on an object, you give it energy (or take energy away). Work is a **scalar**, so it has a size but no direction. (More on that difference in [scalar vs vector](/guides/scalar-vs-vector).)

## When is work zero?

Three situations trip people up, and all three come from the definition.

1. **No movement.** Pushing hard on a wall that doesn't move does zero work on the wall, because \(d = 0\). Your muscles still burn energy, but none is transferred to the wall.
2. **Force at right angles to the motion.** Carrying a bag across a level room: your upward force is at \(90^\circ\) to the horizontal motion, and \(\cos 90^\circ = 0\). So your lifting force does no work on the bag while you walk.
3. **Circular motion.** The tension in a string whirling a ball in a circle, or gravity on a satellite in a circular orbit, always points to the centre, at right angles to the motion. It does no work, which is why the speed stays the same.

## When is work negative?

When the force points **against** the motion, \(\theta = 180^\circ\) and \(\cos 180^\circ = -1\), so the work is negative. Negative work takes energy away from the object.

Friction is the classic example. If a 20 N friction force acts on a sliding box over 5 m, the work done by friction is \(W = 20 \times 5 \times (-1) = -100\ \text{J}\). The box loses 100 J of kinetic energy, which becomes heat.

## How to calculate work: three worked examples

**Example 1: a straight push.** You push a box along the floor with a horizontal force of 50 N for 4 m.

\[ W = F d = 50 \times 4 = 200\ \text{J} \]

**Example 2: a force at an angle.** You pull a suitcase 10 m with a force of 40 N along the handle, which is at \(30^\circ\) to the ground.

\[ W = F d \cos\theta = 40 \times 10 \times \cos 30^\circ = 400 \times 0.866 \approx 346\ \text{J} \]

Only the horizontal part of your pull moves the suitcase forward. The upward part just takes some weight off the wheels.

**Example 3: lifting against gravity.** You lift a 5 kg box 2 m straight up at a steady speed. The force you need equals the box's weight, \(mg\):

\[ W = mgh = 5 \times 9.8 \times 2 = 98\ \text{J} \]

That 98 J ends up stored as gravitational potential energy. This is why \(mgh\) appears both as "work done lifting" and as "potential energy gained".

## The work–energy theorem

The **net** work done on an object equals its change in kinetic energy:

\[ W_{\text{net}} = \Delta KE = \tfrac{1}{2} m v^2 - \tfrac{1}{2} m u^2 \]

Example: a net force of 10 N pushes a 2 kg cart from rest over 5 m on a frictionless track. The net work is \(10 \times 5 = 50\ \text{J}\), so

\[ \tfrac{1}{2}(2) v^2 = 50 \quad\Rightarrow\quad v^2 = 50 \quad\Rightarrow\quad v \approx 7.07\ \text{m/s} \]

This theorem is often faster than using \(F = ma\) and the equations of motion, because you don't need the time.

## What is power?

**Power is how fast work is done**, or how fast energy is transferred:

\[ P = \frac{W}{t} \]

Power is measured in **watts (W)**, where \(1\ \text{W} = 1\ \text{J/s}\). (Don't confuse the unit W for watts with the symbol \(W\) for work.)

Two people can do the same work climbing the same stairs, but the one who runs up develops more power.

**Example: running up stairs.** A 60 kg student climbs 3 m of stairs in 4 s.

1. Work done against gravity: \(W = mgh = 60 \times 9.8 \times 3 = 1{,}764\ \text{J}\).
2. Power: \(P = 1{,}764 / 4 = 441\ \text{W}\).

That's a bit more than half a horsepower (1 hp \(\approx\) 746 W).

### Power from force and velocity

For something moving at a steady speed \(v\) under a force \(F\), there's a handy shortcut:

\[ P = F v \]

A car that needs a 500 N driving force to beat air resistance and friction at 20 m/s is using \(P = 500 \times 20 = 10{,}000\ \text{W} = 10\ \text{kW}\) at the wheels.

## Work and power formulas at a glance

| Quantity | Formula | Unit |
|---|---|---|
| Work (force along motion) | \(W = Fd\) | joule (J) |
| Work (force at an angle) | \(W = Fd\cos\theta\) | joule (J) |
| Work lifting against gravity | \(W = mgh\) | joule (J) |
| Work–energy theorem | \(W_{\text{net}} = \Delta KE\) | joule (J) |
| Power | \(P = W/t\) | watt (W) |
| Power at steady speed | \(P = Fv\) | watt (W) |

For the rest of the formulas you'll meet in mechanics, see the free [physics formula sheet](/formula-sheets/physics-formula-sheet) or our list of [physics formulas](/guides/physics-formulas).

## Common mistakes

- **Using the wrong distance.** Only displacement along the force counts. Use \(\cos\theta\) when the force is at an angle.
- **Forgetting that work can be negative.** Friction and air resistance usually do negative work.
- **Mixing up work and power.** Work is the energy transferred; power is how fast it's transferred.
- **Leaving time in minutes or hours.** Power in watts needs time in seconds.
- **Confusing kilowatts and kilowatt-hours.** A kilowatt is power; a kilowatt-hour (3.6 million joules) is energy.

## Practice problems

1. A 30 N force pushes a crate 6 m along the floor. How much work is done?
   **Answer:** \(W = 30 \times 6 = 180\ \text{J}\).
2. A 100 N force pulls a sled 5 m with the rope at \(60^\circ\) to the ground. How much work does it do?
   **Answer:** \(W = 100 \times 5 \times \cos 60^\circ = 500 \times 0.5 = 250\ \text{J}\).
3. A 1,200 W motor runs for 30 s. How much work does it do?
   **Answer:** \(W = Pt = 1{,}200 \times 30 = 36{,}000\ \text{J}\).
4. A weightlifter raises 20 kg by 1.5 m in 3 s. Find the work done and the power.
   **Answer:** \(W = 20 \times 9.8 \times 1.5 = 294\ \text{J}\); \(P = 294 / 3 = 98\ \text{W}\).

## Where the ideas came from

The word "work" in this sense was introduced by the French engineer Gaspard-Gustave Coriolis in 1829, who wanted a precise measure of what machines accomplish. The unit of work is named after James Prescott Joule, who showed that mechanical work turns into heat at a fixed rate, and the unit of power after James Watt, whose steam engines made "horsepower" a selling point. The forces behind it all come from [Isaac Newton](/app/c/isaac-newton)'s laws, and you can ask him or [Galileo](/app/c/galileo-galilei) to quiz you among our [Physics tutors](/app/explore?tag=Physics).

## Practise it with an AI tutor

> "Give me three work problems where the force is at a different angle each time, including one where the work is zero."
>
> "Explain the difference between work and power with a stairs example, then test me."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the work and kinetic energy chapter of OpenStax University Physics and standard high school physics specifications. All worked examples were recalculated with g = 9.8 m/s².",
  faq: [
    {
      q: "What is work in physics in simple words?",
      a: "Work is done when a force moves something in the direction of the force. It's the energy transferred by the force: work = force × distance.",
    },
    {
      q: "What is the formula for work in physics?",
      a: "W = Fd cos θ, where F is the force, d the distance moved and θ the angle between the force and the motion. If they point the same way, W = Fd.",
    },
    {
      q: "What is the formula for power in physics?",
      a: "P = W/t: power equals work done divided by the time taken. At a steady speed you can also use P = Fv.",
    },
    {
      q: "What is the unit of work?",
      a: "The joule (J), equal to one newton-metre. Power is measured in watts, where 1 W = 1 J/s.",
    },
    {
      q: "Can work be negative?",
      a: "Yes. When a force acts against the motion, like friction, it does negative work and takes energy away from the object.",
    },
    {
      q: "Is work a scalar or a vector?",
      a: "Work is a scalar. It has a size (and can be positive or negative) but no direction, even though it's calculated from force and displacement, which are vectors.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 1: Work and kinetic energy",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    { label: "Wikipedia: Work (physics)", url: "https://en.wikipedia.org/wiki/Work_(physics)" },
    {
      label: "Khan Academy: Work and energy",
      url: "https://www.khanacademy.org/science/physics/work-and-energy",
    },
  ],
  related: ["what-is-energy", "physics-formulas", "free-body-diagrams", "what-is-impulse"],
};
