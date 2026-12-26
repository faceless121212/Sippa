import type { Guide } from "./types";

export const freeBodyDiagrams: Guide = {
  slug: "free-body-diagrams",
  kind: "explainer",
  title: "Free Body Diagrams: How to Draw Them (Step by Step)",
  seoTitle: "Free Body Diagram: How to Draw One, Step by Step",
  description:
    "Learn how to draw a free body diagram step by step: which forces to include, how to label them, and how to use it with F = ma on a ramp example.",
  keyword: "free body diagram",
  keywords: [
    "free body diagram",
    "how to draw a free body diagram",
    "free body diagram examples",
    "free body diagram inclined plane",
    "forces diagram physics",
    "normal force",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Most force problems go wrong before any maths starts, with a missing or invented force. A free body diagram fixes that. Here's how to draw one properly.",
  body: String.raw`
## What is a free body diagram?

**A free body diagram is a simple sketch of one object showing every force acting on it, drawn as arrows from the object.** "Free" means you cut the object free from its surroundings and replace everything touching it with the forces those things exert.

It's the bridge between a messy real situation and Newton's second law, \(F_{\text{net}} = ma\). Get the diagram right and the equations almost write themselves.

## Why bother drawing one?

Physics teachers insist on free body diagrams for a reason. Most mistakes in force problems are missing forces, made-up forces, or forces pointing the wrong way. A diagram forces you to ask, for each force: *what is exerting it, and in which direction?* If you can't name the thing pushing or pulling, the force probably doesn't exist.

## How to draw a free body diagram in 5 steps

1. **Pick one object** and draw it as a dot or a simple box.
2. **Add the weight**, always: \(W = mg\), pointing straight down from the centre.
3. **Find everything touching the object.** Each contact gives a force:
   - A surface gives a **normal force** \(N\), perpendicular to the surface and pushing away from it.
   - A rough surface also gives **friction** \(f\), parallel to the surface and opposing sliding (or attempted sliding).
   - A rope or string gives **tension** \(T\), along the rope and pulling away from the object.
   - A spring gives \(F = kx\) along the spring.
   - Moving through air or water gives **drag**, opposing the motion.
4. **Label each arrow** with its symbol. Make the lengths roughly match the sizes if you can.
5. **Choose axes.** On a slope, tilt the axes so one runs along the slope and one perpendicular to it. Most forces then line up with an axis.

Then write Newton's second law separately for each axis: \(\sum F_x = ma_x\) and \(\sum F_y = ma_y\).

## What NOT to include

- **Forces the object exerts on other things.** Only forces *on* the object belong on its diagram.
- **"The force of motion".** A moving object doesn't carry a force with it. If nothing is pushing it forward, there is no forward force (this was Galileo's and Newton's big insight).
- **Velocity or acceleration arrows.** They aren't forces. Draw them separately if you need them.
- **Net force as an extra arrow.** The net force is the *sum* of the forces already drawn.

## Worked example: a box on a ramp

A 10 kg box sits on a smooth (frictionless) ramp inclined at 30°. Find the normal force and the box's acceleration. Then repeat with friction, \(\mu_k = 0.2\).

**The diagram has two forces:** weight \(mg\) straight down, and the normal force \(N\) perpendicular to the ramp.

Tilt the axes along and perpendicular to the ramp, then split the weight into components:

\[ mg\sin\theta \text{ (down the slope)} \qquad mg\cos\theta \text{ (into the slope)} \]

1. Weight: \(mg = 10 \times 9.81 = 98.1\ \text{N}\).
2. Perpendicular to the ramp, nothing accelerates, so \(N = mg\cos 30^\circ = 98.1 \times 0.866 \approx 85.0\ \text{N}\). The normal force is *less* than the weight.
3. Along the ramp: \(mg\sin 30^\circ = 98.1 \times 0.5 = 49.05\ \text{N}\).
4. Acceleration: \(a = \dfrac{49.05}{10} \approx 4.9\ \text{m/s}^2\), which is \(g\sin\theta\).

**Now add friction** (\(\mu_k = 0.2\)). The diagram gets a third arrow, friction, pointing up the slope against the sliding:

5. Friction: \(f = \mu_k N = 0.2 \times 84.96 \approx 17.0\ \text{N}\).
6. Net force down the slope: \(49.05 - 17.0 \approx 32.1\ \text{N}\).
7. Acceleration: \(a \approx 32.1 / 10 \approx 3.2\ \text{m/s}^2\).

## Common free body diagram examples

- **Book resting on a table:** weight down and normal force up, equal in size. Net force zero.
- **Lamp hanging from a cord:** weight down, tension up.
- **Car moving at constant speed:** the forward push from the road on the tyres equals drag plus rolling resistance. The net force is zero even though the car is moving.
- **Person in a lift accelerating upward:** the normal force from the floor is *greater* than their weight, \(N = m(g + a)\). That's why you feel heavier.
- **Ball in flight (no air resistance):** only weight. No forward force, even while it's moving forward.

## Common mistakes

- **Assuming the normal force always equals the weight.** It doesn't on slopes, in lifts, or when someone pushes down on the object.
- **Drawing friction in the direction of motion.** Friction opposes sliding, or the tendency to slide.
- **Putting both forces of a Newton's third law pair on one diagram.** The pair acts on *different* objects, so the two forces never cancel each other on one diagram.
- **Forgetting the weight**, especially for hanging or sliding objects.

## A little history

The habit of isolating a body and summing the forces on it comes straight from Newton's *Principia* (1687) and his three laws. Galileo had already overturned the old Aristotelian idea that motion needs a continuous push. Today free body diagrams are the first step in every engineering statics course.

Practise force problems with AI portrayals of Newton or Galileo in our [Physics tutors](/app/explore?tag=Physics).

## Practise it with an AI tutor

> "Describe a situation, like a sled being pulled up a hill, and ask me to list every force on the sled. Don't confirm until I've justified each one."
>
> "Check my free body diagram description for missing or invented forces, then let me write the F = ma equations."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the Newton's laws chapters of OpenStax University Physics and standard physics teaching practice. The inclined-plane numbers were checked numerically.",
  faq: [
    {
      q: "What is a free body diagram?",
      a: "A sketch of a single object showing all the forces acting on it as arrows, used to apply Newton's second law.",
    },
    {
      q: "What forces go on a free body diagram?",
      a: "Weight (always), plus a force for every contact: normal force, friction, tension, spring forces and drag, along with any applied pushes or pulls.",
    },
    {
      q: "Is the normal force always equal to weight?",
      a: "No. On a slope N = mg cos θ, in an accelerating lift N = m(g + a), and extra pushes or pulls change it too.",
    },
    {
      q: "Do you include velocity on a free body diagram?",
      a: "No. Only forces belong on the diagram. Velocity and acceleration can be shown separately.",
    },
    {
      q: "How do you draw a free body diagram on an incline?",
      a: "Draw weight straight down and the normal force perpendicular to the slope (plus friction along it), then tilt your axes to the slope and split weight into mg sin θ and mg cos θ.",
    },
    {
      q: "Why is there no forward force on a thrown ball?",
      a: "Once it leaves your hand nothing pushes it forward; it keeps moving by inertia. Only gravity (and air resistance) act on it.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 1: Newton's laws of motion",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    {
      label: "Khan Academy: Forces and Newton's laws",
      url: "https://www.khanacademy.org/science/physics/forces-newtons-laws",
    },
    {
      label: "Britannica: Newton's laws of motion",
      url: "https://www.britannica.com/science/Newtons-laws-of-motion",
    },
  ],
  related: ["physics-formulas", "what-is-torque", "how-to-study-physics"],
};
