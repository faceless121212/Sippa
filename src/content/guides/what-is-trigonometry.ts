import type { Guide } from "./types";

export const whatIsTrigonometry: Guide = {
  slug: "what-is-trigonometry",
  kind: "explainer",
  title: "What Is Trigonometry? A Clear Beginner's Guide",
  seoTitle: "What Is Trigonometry? Sine, Cosine and Tangent Explained",
  description:
    "What trigonometry is, what sine, cosine and tangent mean, SOH CAH TOA, the unit circle and real uses, with a worked example and common mistakes.",
  keyword: "what is trigonometry",
  keywords: [
    "what is trigonometry",
    "trigonometry for beginners",
    "sine cosine tangent",
    "soh cah toa",
    "trigonometry explained",
    "unit circle",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Trigonometry is the maths of triangles and turning. It lets you measure heights you can't climb and distances you can't walk, and it underpins everything from GPS to music.",
  body: String.raw`
## What is trigonometry?

**Trigonometry** is the branch of mathematics that studies the relationships between the angles and the side lengths of triangles. The name comes from Greek: *trigōnon* (triangle) and *metron* (measure). Its three central tools are the **sine**, **cosine** and **tangent** functions.

Once you know one angle and one side of a right-angled triangle, trigonometry lets you work out every other side and angle.

## The intuition: same shape, same ratios

Take any right-angled triangle with a 30° angle. Make it tiny or enormous: the *ratios* between its sides never change, because all such triangles have the same shape. Trigonometry gives those fixed ratios names. That's why a surveyor can measure one distance and one angle on the ground and calculate the height of a mountain.

## Sine, cosine and tangent (SOH CAH TOA)

In a right-angled triangle, label the sides relative to an angle \(\theta\):

- **Hypotenuse**: the longest side, opposite the right angle.
- **Opposite**: the side across from \(\theta\).
- **Adjacent**: the side next to \(\theta\) that isn't the hypotenuse.

Then:

\[ \sin\theta = \frac{\text{opposite}}{\text{hypotenuse}}, \qquad \cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}}, \qquad \tan\theta = \frac{\text{opposite}}{\text{adjacent}} \]

The memory aid **SOH CAH TOA** captures all three: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.

For the classic 3-4-5 triangle, with \(\theta\) opposite the side of length 3: \(\sin\theta = 3/5 = 0.6\), \(\cos\theta = 4/5 = 0.8\) and \(\tan\theta = 3/4 = 0.75\). That angle is about \(36.87^\circ\).

## Worked example: how high does the ladder reach?

A 5-metre ladder leans against a wall at an angle of \(60^\circ\) to the ground. How high up the wall does it reach?

1. **Draw it.** The ladder is the hypotenuse (5 m). The height up the wall is the side **opposite** the \(60^\circ\) angle.
2. **Pick the ratio.** Opposite and hypotenuse means **sine**.
3. **Write the equation:** \(\sin 60^\circ = \dfrac{h}{5}\).
4. **Solve:** \(h = 5 \sin 60^\circ = 5 \times 0.866 \approx 4.33\) m.

To find an angle instead of a side, use the inverse functions. If the opposite side is 3 and the adjacent side is 4, then \(\theta = \tan^{-1}(3/4) \approx 36.87^\circ\).

## Beyond right triangles: the unit circle

Trigonometry doesn't stop at 90°. Draw a circle of radius 1 centred at the origin, and a line from the centre at angle \(\theta\). The point where it meets the circle has coordinates:

\[ (x, y) = (\cos\theta, \sin\theta) \]

This **unit circle** definition works for any angle, including obtuse and negative ones, and it explains why sine and cosine repeat every \(360^\circ\) (or \(2\pi\) radians). It also gives the most important identity in the subject, which is just Pythagoras' theorem on the circle:

\[ \sin^2\theta + \cos^2\theta = 1 \]

## Degrees and radians

Angles can be measured in **degrees** (a full turn is 360°) or **radians** (a full turn is \(2\pi\)). Radians measure the arc length on the unit circle, which makes calculus with trig functions much cleaner. To convert, use \(180^\circ = \pi\) radians.

## Special angles worth memorising

A handful of angles come up constantly, and their exact values are worth knowing by heart:

| Angle | \(\sin\) | \(\cos\) | \(\tan\) |
|---|---|---|---|
| \(0^\circ\) | 0 | 1 | 0 |
| \(30^\circ\) | \(\tfrac12\) | \(\tfrac{\sqrt3}{2}\) | \(\tfrac{1}{\sqrt3}\) |
| \(45^\circ\) | \(\tfrac{\sqrt2}{2}\) | \(\tfrac{\sqrt2}{2}\) | 1 |
| \(60^\circ\) | \(\tfrac{\sqrt3}{2}\) | \(\tfrac12\) | \(\sqrt3\) |
| \(90^\circ\) | 1 | 0 | undefined |

These come from two triangles: half of a square (45-45-90) and half of an equilateral triangle (30-60-90). If you can draw those two shapes, you can rebuild the table any time instead of memorising it blindly.

## What is trigonometry used for?

- **Surveying and navigation**: measuring distances and heights, and triangulating positions. GPS relies on related geometry.
- **Physics and engineering**: splitting forces into components, analysing waves, sound and alternating current.
- **Computer graphics and games**: rotating objects and moving cameras.
- **Music and signal processing**: every sound can be built from sine waves (Fourier analysis).
- **Astronomy**: measuring distances to nearby stars with parallax.

## Common mistakes

- **Calculator in the wrong mode.** \(\sin 30\) is 0.5 in degree mode but about \(-0.988\) in radian mode. Check the mode before every exam.
- **Mixing up opposite and adjacent.** These labels depend on *which* angle you're using; relabel them when you change angles.
- **Using SOH CAH TOA on non-right triangles.** For other triangles, use the sine rule or cosine rule instead.
- **Writing \(\sin^{-1}x\) as \(1/\sin x\).** \(\sin^{-1}\) means the inverse function (arcsine), not the reciprocal.

## A short history

The Greek astronomer **Hipparchus** (2nd century BCE) built some of the first tables of chords, an early version of sine values, to predict the positions of stars. Indian mathematicians, including **Aryabhata** around 500 CE, introduced the sine function in a form close to the modern one. Medieval Islamic scholars developed all six trig functions and the sine rule. Centuries later, **Leonhard Euler** linked trigonometry to the exponential function, which you can read about in our guide to [Euler's identity](/guides/eulers-identity). Euler is one of our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me three right-triangle problems, one each needing sine, cosine and tangent. Don't tell me which. Ask me to choose and explain why."

> "Walk me through the unit circle. Ask me to find sin and cos of 30°, 45° and 60° myself before you confirm."

> "I want to understand why sin²θ + cos²θ = 1. Guide me with questions, not the answer."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard references (OpenStax Algebra and Trigonometry, Britannica) and checked by recomputing every worked example.",
  faq: [
    {
      q: "What is trigonometry in simple words?",
      a: "Trigonometry is the maths of how angles and side lengths in triangles relate, using sine, cosine and tangent.",
    },
    {
      q: "What does SOH CAH TOA mean?",
      a: "Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent, for right-angled triangles.",
    },
    {
      q: "Is trigonometry hard?",
      a: "The basics are approachable once you're comfortable with algebra and Pythagoras' theorem. The unit circle and identities take more practice.",
    },
    {
      q: "What is trigonometry used for in real life?",
      a: "Surveying, navigation, engineering, physics, computer graphics, music and astronomy all use trigonometry.",
    },
    {
      q: "What grade is trigonometry taught in?",
      a: "Right-triangle trigonometry usually appears around ages 14–16; the unit circle and identities come later, in precalculus.",
    },
    {
      q: "What is the difference between degrees and radians?",
      a: "Both measure angles. A full turn is 360 degrees or 2π radians, so 180° equals π radians.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Algebra and Trigonometry",
      url: "https://openstax.org/details/books/algebra-and-trigonometry-2e",
    },
    { label: "Britannica: Trigonometry", url: "https://www.britannica.com/science/trigonometry" },
    { label: "Wolfram MathWorld: Trigonometry", url: "https://mathworld.wolfram.com/Trigonometry.html" },
  ],
  related: ["eulers-identity", "what-is-a-vector", "how-to-get-better-at-math"],
};
