import type { Guide } from "./types";

export const projectileMotion: Guide = {
  slug: "projectile-motion",
  kind: "explainer",
  title: "Projectile Motion Explained: Formulas and a Worked Example",
  seoTitle: "Projectile Motion: Formulas, Examples and Explanation",
  description:
    "Projectile motion explained simply: why horizontal and vertical motion are independent, the key formulas for range, height and time, and a worked example.",
  keyword: "projectile motion",
  keywords: [
    "projectile motion",
    "projectile motion formula",
    "projectile motion equations",
    "range of a projectile",
    "maximum height projectile",
    "time of flight formula",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "A thrown ball, a kicked football and a water jet all follow the same curve. The trick to every projectile problem is one idea Galileo worked out four centuries ago: split the motion in two.",
  body: String.raw`
## What is projectile motion?

**Projectile motion** is the motion of an object that is launched into the air and then moves under gravity alone. Once it leaves your hand, a ball is a projectile. Ignoring air resistance, it follows a **parabola**.

The key fact: **horizontal and vertical motion are independent.** Horizontally, nothing pushes or pulls the ball, so it moves at constant speed. Vertically, gravity pulls it down with a constant acceleration \(g \approx 9.8\ \text{m/s}^2\). Solve the two directions separately, linked only by time.

## The intuition: drop one, throw one

Hold one coin in each hand at the same height. Drop the first and flick the second sideways at the same moment. Which lands first?

They land at the **same time**. The sideways flick gives the second coin horizontal speed, but it doesn't change how fast it falls. Gravity acts the same on both. This surprises almost everyone, and it's the whole key to projectile motion.

## The formulas

Launch a projectile at speed \(v_0\) and angle \(\theta\) above the horizontal. First split the launch velocity into [vector components](/guides/what-is-a-vector):

\[ v_x = v_0\cos\theta, \qquad v_y = v_0\sin\theta \]

Then use the equations of motion in each direction (taking up as positive):

\[ x = v_x t, \qquad y = v_y t - \tfrac{1}{2} g t^2 \]

For a projectile that lands at the same height it was launched from, three results follow:

\[ \text{Time of flight: } T = \frac{2 v_0 \sin\theta}{g} \]

\[ \text{Maximum height: } H = \frac{(v_0 \sin\theta)^2}{2g} \]

\[ \text{Range: } R = \frac{v_0^2 \sin 2\theta}{g} \]

The range formula shows why **45° gives the greatest range** on level ground: \(\sin 2\theta\) is largest, equal to 1, when \(2\theta = 90^\circ\). It also shows that complementary angles, such as 30° and 60°, give the same range.

## Worked example: a ball kicked at 30°

A ball is kicked at \(v_0 = 20\ \text{m/s}\) at \(30^\circ\) above level ground. Use \(g = 9.8\ \text{m/s}^2\) and ignore air resistance.

1. **Components:** \(v_x = 20\cos 30^\circ \approx 17.32\ \text{m/s}\) and \(v_y = 20\sin 30^\circ = 10\ \text{m/s}\).
2. **Time of flight:** \(T = 2 \times 10 / 9.8 \approx 2.04\ \text{s}\).
3. **Maximum height:** \(H = 10^2 / (2 \times 9.8) \approx 5.10\ \text{m}\).
4. **Range:** \(R = v_x T \approx 17.32 \times 2.04 \approx 35.3\ \text{m}\). Check with the formula: \(20^2 \sin 60^\circ / 9.8 \approx 35.3\ \text{m}\). ✓

Kicked at 45° instead, the same ball would travel \(20^2 / 9.8 \approx 40.8\ \text{m}\).

At the top of the flight, the vertical velocity is zero, but the horizontal velocity is still 17.32 m/s. The ball is never "stopped" at the top.

## Horizontal launches: a special case

If a projectile is launched horizontally, say a ball rolling off a table, the vertical launch velocity is zero. The fall time then depends only on the height: from \(h = \tfrac{1}{2} g t^2\), \(t = \sqrt{2h/g}\). A ball rolling off a 1.2 m table at 3 m/s falls for \(\sqrt{2 \times 1.2 / 9.8} \approx 0.49\ \text{s}\) and lands about \(3 \times 0.49 \approx 1.48\ \text{m}\) from the table's edge. Notice that the horizontal speed only affects *where* it lands, not *when*, which is the coin experiment again.

## Common mistakes

- **Using the full launch speed in both directions.** Always resolve \(v_0\) into \(v_x\) and \(v_y\) first.
- **Thinking acceleration is zero at the top.** Velocity's vertical part is zero there, but acceleration is still \(g\) downwards the whole time.
- **Using the level-ground formulas for a cliff launch.** If the projectile lands lower or higher than it started, \(T\), \(H\) and \(R\) above don't apply. Go back to \(y = v_y t - \tfrac{1}{2} g t^2\) and solve the [quadratic](/guides/how-to-solve-quadratic-equations) for \(t\).
- **Sign errors.** Pick a direction as positive, write it down, and stick to it.
- **Calculator in radians.** If \(\sin 30^\circ\) comes out as −0.988, your calculator is in radian mode.

## Where air resistance comes in

Real projectiles feel drag, which slows them horizontally and vertically. A real football or golf ball travels less far than the formula predicts, and the best launch angle is often below 45°. Introductory physics ignores drag because the simple model already captures the main idea and makes good predictions for heavy, slow objects.

## A short history

Before the 1600s, many people followed Aristotle's idea that a thrown object moves in a straight line until its "impetus" runs out, then falls straight down. **Galileo Galilei** showed, through experiments with balls rolling down inclines, that falling objects accelerate uniformly and that horizontal and vertical motion combine to make a parabola. He published the result in *Two New Sciences* (1638). **Isaac Newton** later explained why: a constant force, gravity, produces a constant acceleration.

In Sippa you can ask AI portrayals of [Galileo and Newton](/app/explore?tag=Physics) to walk you through their own reasoning.

## Practice problems

Use \(g = 9.81\ \text{m/s}^2\) and ignore air resistance.

1. A ball is thrown horizontally at 15 m/s from the top of a 20 m cliff. How long does it fall, and how far from the base does it land?
   **Answer:** Vertically it falls from rest: \(t = \sqrt{2h/g} = \sqrt{40/9.81} \approx 2.02\ \text{s}\). Horizontally, \(x = 15 \times 2.02 \approx 30.3\ \text{m}\).
2. A ball is launched at 20 m/s at 45° on level ground. Find its range and maximum height.
   **Answer:** \(R = v_0^2 \sin 90^\circ / g = 400/9.81 \approx 40.8\ \text{m}\). \(H = (20 \sin 45^\circ)^2 / (2g) = 200/19.62 \approx 10.2\ \text{m}\).
3. A projectile is launched at 25 m/s at 60°. How long is it in the air?
   **Answer:** \(T = 2v_0\sin\theta/g = 2 \times 25 \times 0.866 / 9.81 \approx 4.41\ \text{s}\).
4. A ball is thrown straight up at 15 m/s. How high does it go?
   **Answer:** This is the \(\theta = 90^\circ\) case: \(H = v_0^2/(2g) = 225/19.62 \approx 11.5\ \text{m}\).

## A problem-solving checklist

1. Draw the path and mark the launch point, the landing point and the highest point.
2. Split the initial velocity into \(v_x\) and \(v_y\).
3. Write separate lists of what you know for horizontal and vertical motion. Horizontal acceleration is 0; vertical acceleration is \(-g\).
4. Find the time first, usually from the vertical motion, because time is the one quantity both directions share.
5. Use that time in the horizontal equation to get the distance.
6. Check that the answer is sensible: is the height positive, and is the range shorter than a football pitch for a kicked ball?

## Practise it with an AI tutor

> "Give me a projectile problem with a ball thrown off a 10 m cliff. Let me solve it step by step and only correct me when I go wrong."
>
> "Why does 45° give the maximum range? Ask me questions until I can explain it myself."
>
> "Check my numbers: v0 = 15 m/s at 60°. I got a range of 19.9 m."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the standard kinematics treatment in OpenStax University Physics, Volume 1. All worked-example numbers were recalculated with a script.",
  faq: [
    {
      q: "What is projectile motion?",
      a: "The motion of an object launched into the air that then moves under gravity alone. Without air resistance, its path is a parabola.",
    },
    {
      q: "What angle gives the maximum range?",
      a: "45° on level ground, ignoring air resistance, because sin 2θ is largest at θ = 45°.",
    },
    {
      q: "What is the formula for the range of a projectile?",
      a: "R = v₀² sin 2θ / g, for a projectile that lands at the same height it was launched from.",
    },
    {
      q: "Is the velocity zero at the top of a projectile's path?",
      a: "Only the vertical part. The horizontal velocity stays the same throughout the flight.",
    },
    {
      q: "Why are horizontal and vertical motion independent?",
      a: "Gravity acts only vertically, so it changes the vertical velocity but not the horizontal one.",
    },
    {
      q: "Does a heavier object travel farther?",
      a: "Without air resistance, no: mass doesn't appear in the equations. With air resistance, heavier, denser objects are slowed less.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics, Volume 1: Projectile Motion",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    { label: "Projectile motion (Wikipedia)", url: "https://en.wikipedia.org/wiki/Projectile_motion" },
    {
      label: "PhET: Projectile Motion simulation",
      url: "https://phet.colorado.edu/en/simulations/projectile-motion",
    },
  ],
  related: ["what-is-a-vector", "free-body-diagrams", "physics-formulas"],
};
