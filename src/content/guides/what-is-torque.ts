import type { Guide } from "./types";

export const whatIsTorque: Guide = {
  slug: "what-is-torque",
  kind: "explainer",
  title: "What Is Torque? Definition, Formula and Examples",
  seoTitle: "What Is Torque? Formula, Units and Examples",
  description:
    "What is torque? A clear explanation of the turning effect of a force, the torque formula τ = rF sin θ, units, levers, engines and a worked example.",
  keyword: "what is torque",
  keywords: [
    "what is torque",
    "torque formula",
    "torque definition",
    "torque physics",
    "units of torque",
    "torque vs force",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Torque is why door handles sit far from the hinges and why a longer wrench loosens a stubborn bolt. Here's what it is, how to calculate it, and what it means for engines.",
  body: String.raw`
## What is torque?

**Torque is the turning effect of a force: how strongly a force makes something rotate about a pivot.** It depends on three things: how hard you push, how far from the pivot you push, and the angle at which you push.

If force is what makes things speed up in a straight line, torque is what makes them spin up. Torque is to rotation what force is to straight-line motion.

## The intuition: doors and wrenches

Try pushing a door open right next to its hinges. It's surprisingly hard. Push at the handle, far from the hinges, and it swings easily with the same effort. The distance from the pivot multiplies the turning effect of your push.

The angle matters too. Push straight into the edge of the door, toward the hinges, and nothing happens however hard you push. Only the part of the force that's **perpendicular** to the door turns it. That's why the most effective push is at right angles to the door.

The same logic explains why a long wrench loosens a stuck bolt, why a seesaw balances a heavy adult near the middle against a light child at the end, and why bicycle gears matter.

## The torque formula

\[ \tau = rF\sin\theta \]

- \(\tau\) (the Greek letter tau) is the torque, in newton-metres (N·m)
- \(r\) is the distance from the pivot to where the force is applied, in metres (the "lever arm")
- \(F\) is the size of the force, in newtons
- \(\theta\) is the angle between the lever arm and the force

When the force is perpendicular, \(\sin 90^\circ = 1\) and the formula simplifies to \(\tau = rF\). When the force points along the lever arm, \(\sin 0^\circ = 0\) and the torque is zero.

Torque has a direction. By convention, counterclockwise torques are positive and clockwise torques are negative. Formally, torque is a [vector](/guides/what-is-a-vector) cross product, \(\vec{\tau} = \vec{r} \times \vec{F}\), and points along the axis of rotation.

### Torque and rotation

Newton's second law has a rotational version:

\[ \tau_{\text{net}} = I\alpha \]

where \(I\) is the **moment of inertia** (how hard an object is to spin, depending on its mass and how far that mass is from the axis) and \(\alpha\) is the angular acceleration. It mirrors \(F = ma\) exactly.

## Worked example: loosening a bolt

You pull on a wrench with a force of 40 N, 0.3 m from the bolt.

1. **Pulling at right angles:** \(\tau = rF\sin 90^\circ = 0.3 \times 40 \times 1 = 12\ \text{N·m}\).
2. **Pulling at 30° to the wrench:** \(\tau = 0.3 \times 40 \times \sin 30^\circ = 0.3 \times 40 \times 0.5 = 6\ \text{N·m}\). The same pull gives half the turning effect.
3. **Using a wrench twice as long (0.6 m), pulling at right angles:** \(\tau = 0.6 \times 40 = 24\ \text{N·m}\). Doubling the lever arm doubles the torque.

If the bolt needs 20 N·m to break free, the short wrench at right angles won't do it, but the long one will.

## Balancing torques: the seesaw

An object is in **rotational equilibrium** when the clockwise and counterclockwise torques balance:

\[ \sum \tau = 0 \]

A 60 kg parent sits 1 m from the pivot of a seesaw. Where must a 20 kg child sit to balance? The weights cancel the \(g\), so \(60 \times 1 = 20 \times d\), giving \(d = 3\) m. This is the principle of the lever, which Archimedes described more than 2,200 years ago: "Give me a place to stand, and I shall move the Earth."

## Torque in cars and engines

Car specs list torque (in N·m or lb·ft) alongside horsepower. Torque measures the engine's twisting force on the crankshaft, which you feel as acceleration from low speed. Power links torque to how fast the engine spins:

\[ P = \tau\omega \]

where \(\omega\) is the angular speed in rad/s. Electric motors produce high torque from a standstill, which is why electric cars feel so quick off the line.

## Common mistakes

- **Using the full distance when the force isn't perpendicular.** Multiply by \(\sin\theta\), or use the perpendicular distance from the pivot to the line of the force.
- **Mixing up torque and work.** Both can be written in N·m, but torque is a turning effect and work is energy. Physicists write torque in N·m and energy in joules to keep them apart.
- **Forgetting signs.** Decide which way is positive (usually counterclockwise) and stick to it.
- **Measuring r from the wrong point.** It's always from the pivot or axis of rotation.

## Who discovered torque?

Archimedes worked out the law of the lever in the 3rd century BC: weights balance when they are inversely proportional to their distances from the fulcrum. The idea of torque as a quantity, and its role in rotational dynamics, was developed through the 1700s, notably by Leonhard Euler, who extended Newton's laws to rotating bodies.

You can learn levers and rotation from AI portrayals of Archimedes or Euler in our [Physics tutors](/app/explore?tag=Physics) and [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me three seesaw and lever problems. Make me draw the forces and pick the pivot myself before calculating."
>
> "Quiz me on when torque is zero, and push back if my reasoning is vague."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the rotation and torque chapters of OpenStax University Physics. The worked examples were checked numerically, and the history follows standard accounts of Archimedes' law of the lever.",
  faq: [
    {
      q: "What is torque in simple words?",
      a: "Torque is how much a force makes something turn. It's bigger when you push harder, push further from the pivot, or push at right angles.",
    },
    {
      q: "What is the formula for torque?",
      a: "τ = rF sin θ, where r is the distance from the pivot, F is the force and θ is the angle between them. For a perpendicular force, τ = rF.",
    },
    {
      q: "What is the unit of torque?",
      a: "The newton-metre (N·m) in SI units. In the US, car torque is often given in pound-feet (lb·ft); 1 lb·ft ≈ 1.356 N·m.",
    },
    {
      q: "What is the difference between torque and force?",
      a: "Force causes straight-line acceleration; torque causes rotational acceleration. Torque is force multiplied by its perpendicular distance from the pivot.",
    },
    {
      q: "Is torque the same as horsepower?",
      a: "No. Torque is a twisting force; power is how fast work is done. Power equals torque times angular speed, so an engine's power depends on both torque and rpm.",
    },
    {
      q: "Why is torque zero when the force passes through the pivot?",
      a: "Because the lever arm, the perpendicular distance from the pivot to the force's line of action, is zero, so the force has no turning effect.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 1: Fixed-axis rotation",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    { label: "Britannica: Torque", url: "https://www.britannica.com/science/torque" },
    {
      label: "Khan Academy: Torque and angular momentum",
      url: "https://www.khanacademy.org/science/physics/torque-angular-momentum",
    },
  ],
  related: ["physics-formulas", "free-body-diagrams", "what-is-a-vector"],
};
