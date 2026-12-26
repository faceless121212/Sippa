import type { Guide } from "./types";

export const unitCircleExplained: Guide = {
  slug: "unit-circle-explained",
  kind: "explainer",
  title: "The Unit Circle Explained: Values, Chart and How to Memorize It",
  seoTitle: "Unit Circle Explained: Chart, Values and Easy Tricks",
  description:
    "What the unit circle is, the exact sin, cos and tan values for every key angle, quadrant signs, reference angles, radians and easy tricks to memorize it.",
  keyword: "unit circle",
  keywords: [
    "unit circle",
    "unit circle chart",
    "unit circle values",
    "how to memorize the unit circle",
    "unit circle radians",
    "unit circle trig",
    "unit circle tan",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "The unit circle turns trigonometry from a list of memorised ratios into a picture. Learn one quadrant and three patterns, and you can read off the sine, cosine and tangent of any key angle in seconds.",
  atAGlance: [
    ["Radius", "1, centred at (0, 0)"],
    ["Point at angle θ", "(cos θ, sin θ)"],
    ["Full turn", "360° = 2π radians"],
    ["Key identity", "sin²θ + cos²θ = 1"],
    ["Signs by quadrant", "All, Sine, Tangent, Cosine"],
  ],
  body: String.raw`
## What is the unit circle?

The **unit circle** is a circle with radius 1 centred at the origin \((0, 0)\). Draw an angle \(\theta\) from the positive \(x\)-axis, measured counterclockwise. The point where the angle's arm meets the circle has coordinates

\[ (x, y) = (\cos\theta,\ \sin\theta) \]

That's the whole idea: **cosine is the \(x\)-coordinate, sine is the \(y\)-coordinate**, and tangent is their ratio:

\[ \tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{y}{x} \]

Because the radius is 1, the hypotenuse of every right triangle you draw inside the circle is 1, so "opposite over hypotenuse" is just the \(y\)-value. That's why the unit circle extends [trigonometry](/guides/what-is-trigonometry) beyond acute angles to every angle, including obtuse, negative and greater than 360°.

## The intuition: a point going round

Picture a point walking counterclockwise around the circle, starting at \((1, 0)\). As it climbs to the top, its height (sine) rises from 0 to 1 while its horizontal position (cosine) falls from 1 to 0. Over the left side, cosine turns negative; along the bottom, sine turns negative. After one full lap the values repeat.

Plot the height against the angle and you get the familiar sine wave. That's why trigonometry describes anything that repeats: sound, light, tides, alternating current and [simple harmonic motion](/guides/simple-harmonic-motion).

## Degrees and radians

Angles on the unit circle are usually given in **radians**. One radian is the angle that cuts off an arc of length 1 on the unit circle. Since the circumference is \(2\pi r = 2\pi\), a full turn is \(2\pi\) radians (see [what pi is](/guides/what-is-pi)):

\[ 360^\circ = 2\pi \text{ rad} \qquad 180^\circ = \pi \text{ rad} \qquad \text{radians} = \text{degrees} \times \frac{\pi}{180} \]

So \(30^\circ = \tfrac{\pi}{6}\), \(45^\circ = \tfrac{\pi}{4}\), \(60^\circ = \tfrac{\pi}{3}\) and \(90^\circ = \tfrac{\pi}{2}\).

## The unit circle values: first quadrant

These five angles are the ones to know by heart. Every other key angle is a reflection of one of them.

| Degrees | Radians | Point \((\cos, \sin)\) | \(\sin\theta\) | \(\cos\theta\) | \(\tan\theta\) |
| --- | --- | --- | --- | --- | --- |
| 0° | \(0\) | \((1, 0)\) | \(0\) | \(1\) | \(0\) |
| 30° | \(\tfrac{\pi}{6}\) | \(\left(\tfrac{\sqrt3}{2}, \tfrac12\right)\) | \(\tfrac12\) | \(\tfrac{\sqrt3}{2}\) | \(\tfrac{\sqrt3}{3}\) |
| 45° | \(\tfrac{\pi}{4}\) | \(\left(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\right)\) | \(\tfrac{\sqrt2}{2}\) | \(\tfrac{\sqrt2}{2}\) | \(1\) |
| 60° | \(\tfrac{\pi}{3}\) | \(\left(\tfrac12, \tfrac{\sqrt3}{2}\right)\) | \(\tfrac{\sqrt3}{2}\) | \(\tfrac12\) | \(\sqrt3\) |
| 90° | \(\tfrac{\pi}{2}\) | \((0, 1)\) | \(1\) | \(0\) | undefined |

Tangent at 90° is undefined because it would mean dividing by \(\cos 90^\circ = 0\). Note that \(\tfrac{\sqrt3}{3}\) is the same as \(\tfrac{1}{\sqrt3} \approx 0.577\).

## The memory trick: count 0 to 4

Write the sines of 0°, 30°, 45°, 60°, 90° as square roots over 2:

\[ \frac{\sqrt0}{2},\ \frac{\sqrt1}{2},\ \frac{\sqrt2}{2},\ \frac{\sqrt3}{2},\ \frac{\sqrt4}{2} \]

That simplifies to \(0, \tfrac12, \tfrac{\sqrt2}{2}, \tfrac{\sqrt3}{2}, 1\): the sine column. **Cosine is the same list backwards.** Tangent is sine divided by cosine. Three facts, and the whole first quadrant is yours.

A second trick: the angles 30° and 60° swap their sine and cosine values, and at 45° they're equal, because the triangle is symmetric.

## Quadrant signs: All Students Take Calculus

The values in the other three quadrants are the same numbers with different signs. The signs follow from the coordinates: \(x\) (cosine) is negative on the left, \(y\) (sine) is negative at the bottom.

| Quadrant | Angles | \(\sin\) | \(\cos\) | \(\tan\) | Positive |
| --- | --- | --- | --- | --- | --- |
| I | 0° to 90° | + | + | + | **A**ll |
| II | 90° to 180° | + | − | − | **S**ine |
| III | 180° to 270° | − | − | + | **T**angent |
| IV | 270° to 360° | − | + | − | **C**osine |

Read the bold letters counterclockwise from quadrant I: **All Students Take Calculus** (or "ASTC").

## Reference angles: finding any value

To find a trig value for any key angle:

1. **Find the reference angle**, the acute angle between the arm and the \(x\)-axis. In quadrant II it's \(180^\circ - \theta\); in III, \(\theta - 180^\circ\); in IV, \(360^\circ - \theta\).
2. **Look up** the value for the reference angle in the first-quadrant table.
3. **Apply the sign** for the quadrant.

**Worked example 1: \(\sin 150^\circ\).** Quadrant II, reference angle \(180^\circ - 150^\circ = 30^\circ\). \(\sin 30^\circ = \tfrac12\), and sine is positive in II, so \(\sin 150^\circ = \tfrac12\).

**Worked example 2: \(\cos 240^\circ\) (that is, \(\tfrac{4\pi}{3}\)).** Quadrant III, reference angle \(60^\circ\). \(\cos 60^\circ = \tfrac12\), and cosine is negative in III, so \(\cos 240^\circ = -\tfrac12\).

**Worked example 3: \(\tan 315^\circ\) (that is, \(\tfrac{7\pi}{4}\)).** Quadrant IV, reference angle \(45^\circ\). \(\tan 45^\circ = 1\), and tangent is negative in IV, so \(\tan 315^\circ = -1\).

**Worked example 4: \(\sin\left(-\tfrac{\pi}{6}\right)\).** A negative angle goes clockwise, landing in quadrant IV at the same spot as \(330^\circ\). Sine is negative there, so the answer is \(-\tfrac12\).

The full set of key angles in radians, going round: \(\tfrac{\pi}{6}, \tfrac{\pi}{4}, \tfrac{\pi}{3}, \tfrac{\pi}{2}, \tfrac{2\pi}{3}, \tfrac{3\pi}{4}, \tfrac{5\pi}{6}, \pi, \tfrac{7\pi}{6}, \tfrac{5\pi}{4}, \tfrac{4\pi}{3}, \tfrac{3\pi}{2}, \tfrac{5\pi}{3}, \tfrac{7\pi}{4}, \tfrac{11\pi}{6}, 2\pi\).

## The Pythagorean identity

Every point on the unit circle satisfies \(x^{2} + y^{2} = 1\). Substitute \(x = \cos\theta\) and \(y = \sin\theta\) and you get the most important identity in trigonometry:

\[ \sin^{2}\theta + \cos^{2}\theta = 1 \]

Use it to check your table: at 60°, \(\left(\tfrac{\sqrt3}{2}\right)^{2} + \left(\tfrac12\right)^{2} = \tfrac34 + \tfrac14 = 1\) ✓.

## Common mistakes

- **Swapping sine and cosine.** Cosine is \(x\) (across), sine is \(y\) (up). Alphabetical order helps: \((x, y)\) = \((\cos, \sin)\), "c" before "s".
- **Wrong sign in another quadrant.** Always find the quadrant first, then use ASTC.
- **Calculator in the wrong mode.** \(\sin(30)\) in radian mode gives about −0.988, not 0.5. Check for DEG or RAD.
- **Measuring clockwise.** Positive angles go counterclockwise from the positive \(x\)-axis.
- **Thinking tan 90° is infinity.** It's undefined; the tangent graph has an asymptote there.

## A short history

Trigonometry began as astronomy. The Greek astronomer Hipparchus built tables of chords in a circle in the 2nd century BC, and Ptolemy extended them. Indian mathematicians, including Aryabhata around AD 499, switched to half-chords, the ancestor of our sine. The modern view, with sine and cosine as coordinates on a circle of radius 1, was set out by **Leonhard Euler** in his 1748 *Introductio in analysin infinitorum*. It also led him to [Euler's identity](/guides/eulers-identity), which ties the unit circle to \(e\) and \(i\). You can ask [Euler](/app/c/leonhard-euler) about it directly; he's one of our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Quiz me on the unit circle: give me a random angle in degrees or radians and ask for sin, cos or tan. Keep score and focus on the ones I miss."

> "Walk me through reference angles with five examples, one in each quadrant plus a negative angle. Let me answer before you explain."

> "Explain why sin²θ + cos²θ = 1 using the unit circle, then ask me to verify it at three angles."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard precalculus references (OpenStax Algebra and Trigonometry 2e, Chapter 7) and checked by computing every table value numerically in Python and verifying the signs in each quadrant.",
  faq: [
    {
      q: "What is the unit circle?",
      a: "A circle of radius 1 centred at the origin. The point at angle θ is (cos θ, sin θ), so it lets you read sine and cosine as coordinates.",
    },
    {
      q: "How do you memorize the unit circle?",
      a: "Learn the first quadrant only. Sines of 0°, 30°, 45°, 60°, 90° are √0/2, √1/2, √2/2, √3/2, √4/2; cosines are the same list backwards. Then use reference angles and the ASTC sign rule.",
    },
    {
      q: "What is tan on the unit circle?",
      a: "Tangent is sin θ / cos θ, the y-coordinate divided by the x-coordinate. It's undefined where cos θ = 0, at 90° and 270°.",
    },
    {
      q: "What is sin 30° on the unit circle?",
      a: "sin 30° = sin(π/6) = 1/2. The point is (√3/2, 1/2).",
    },
    {
      q: "Which trig functions are positive in each quadrant?",
      a: "Quadrant I: all. II: sine. III: tangent. IV: cosine. Remember it as All Students Take Calculus.",
    },
    {
      q: "Why is the unit circle in radians?",
      a: "A radian is the angle whose arc on the unit circle has length 1, so a full turn is exactly 2π. Radians make calculus formulas, like the derivative of sin x being cos x, work cleanly.",
    },
    {
      q: "What is cos 240°?",
      a: "−1/2. 240° is in quadrant III with a reference angle of 60°, and cosine is negative there.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Algebra and Trigonometry 2e",
      url: "https://openstax.org/details/books/algebra-and-trigonometry-2e",
    },
    { label: "Wolfram MathWorld: Unit circle", url: "https://mathworld.wolfram.com/UnitCircle.html" },
    { label: "Khan Academy: Trigonometry", url: "https://www.khanacademy.org/math/trigonometry" },
    { label: "Britannica: Trigonometry", url: "https://www.britannica.com/science/trigonometry" },
  ],
  related: ["what-is-trigonometry", "what-is-pi", "eulers-identity"],
};
