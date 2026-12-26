import type { Guide } from "./types";

export const whatIsAnIntegral: Guide = {
  slug: "what-is-an-integral",
  kind: "explainer",
  title: "What Is an Integral? Area, Accumulation and Examples",
  seoTitle: "What Is an Integral? Calculus Integration Explained",
  description:
    "An integral adds up infinitely many tiny pieces to find a total, such as the area under a curve. Learn definite vs indefinite integrals with examples.",
  keyword: "what is an integral",
  keywords: [
    "what is an integral",
    "integral definition",
    "integration explained",
    "definite integral",
    "indefinite integral",
    "area under a curve",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "If the derivative breaks change into instants, the integral adds the instants back up. It finds areas, distances, volumes and totals of anything that changes continuously.",
  body: String.raw`
## What is an integral?

**An integral adds up a continuously changing quantity to find a total.** Geometrically, the definite integral of a function between two points is the area between its graph and the x-axis.

It's written with Leibniz's elongated S, for "sum":

\[ \int_a^b f(x) \, dx \]

read as "the integral of \(f(x)\) from \(a\) to \(b\)". The \(dx\) stands for a tiny width, so the whole expression means "add up \(f(x) \times\) tiny width, from \(a\) to \(b\)".

## The intuition: adding up thin strips

Suppose you know a car's speed at every moment and want the total distance. If the speed were constant, distance = speed × time: the area of a rectangle on a speed–time graph. When the speed varies, slice the time into thin strips. In each strip the speed is roughly constant, so each strip is roughly a rectangle. Add up the rectangles to get roughly the distance.

Now make the strips thinner. The approximation gets better and better, and the [limit](/guides/what-is-a-limit-in-calculus) of these sums is the exact answer. That limit is the integral.

## Worked example: area under y = x²

Find the area under \(y = x^2\) between \(x = 0\) and \(x = 3\).

**Step 1: estimate with rectangles.** Use 3 rectangles of width 1, with heights taken at the right edge: \(1^2 + 2^2 + 3^2 = 1 + 4 + 9 = 14\). That overestimates, because the curve rises inside each strip. With 6 rectangles of width 0.5, using the height at each strip's midpoint, the sum is 8.9375, much closer.

**Step 2: calculate exactly.** The antiderivative of \(x^2\) is \(\tfrac{x^3}{3}\), because differentiating \(\tfrac{x^3}{3}\) gives \(x^2\). Then

\[ \int_0^3 x^2 \, dx = \frac{x^3}{3} \Big|_0^3 = \frac{27}{3} - 0 = 9 \]

The exact area is **9**, and the rectangle estimates were closing in on it.

## Definite vs indefinite integrals

- A **definite integral** has limits (\(a\) and \(b\)) and gives a **number**: an area or a total, like the 9 above.
- An **indefinite integral** has no limits and gives a **family of functions**, the antiderivatives:
\[ \int 2x \, dx = x^2 + C \]
The \(+C\) is there because any constant differentiates to zero, so \(x^2 + 5\) and \(x^2 - 1\) are also antiderivatives of \(2x\).

## The fundamental theorem of calculus

The link between areas and derivatives is the most important result in calculus. It says that if \(F\) is an antiderivative of \(f\) (so \(F' = f\)), then

\[ \int_a^b f(x) \, dx = F(b) - F(a) \]

That's why the example above worked: instead of adding infinitely many rectangles, we found a function whose derivative is \(x^2\) and subtracted its values at the ends. Integration and differentiation are inverse operations. See [what is a derivative](/guides/what-is-a-derivative).

## Basic integration rules

- **Power rule:** \(\displaystyle \int x^n \, dx = \frac{x^{n+1}}{n+1} + C\) for \(n \neq -1\).
- **Special case:** \(\displaystyle \int \frac{1}{x} \, dx = \ln|x| + C\).
- **Constants and sums:** integrate term by term, and constants multiply through.
- **Harder integrals** use substitution (the chain rule in reverse) and integration by parts (the product rule in reverse).

**Example:** \(\displaystyle \int (6x^2 + 4) \, dx = 2x^3 + 4x + C\).

## What integrals are used for

- **Physics:** distance from velocity, work done by a varying force, and the centre of mass.
- **Engineering:** volumes of tanks and shapes, and loads on beams.
- **Probability and statistics:** the area under a probability curve gives a probability.
- **Economics:** total revenue from marginal revenue, and consumer surplus.
- **Medicine:** the total exposure to a drug is the area under its concentration curve.

## Integrals beyond area: volume

Integrals can also build up volumes. Spin the curve \(y = \sqrt{x}\) between \(x = 0\) and \(x = 4\) around the x-axis to make a bowl shape. Each thin slice is a disc of radius \(\sqrt{x}\), so its area is \(\pi x\). Adding the discs gives

\[ V = \int_0^4 \pi x \, dx = \frac{\pi x^2}{2} \Big|_0^4 = 8\pi \approx 25.1 \]

The same idea, slicing and summing, is how engineers find the volume of tanks, domes and machine parts.

## Common mistakes

- **Forgetting \(+C\)** on indefinite integrals.
- **Forgetting that area below the x-axis counts as negative.** The integral of \(\sin x\) from 0 to \(2\pi\) is 0, even though the shaded area isn't. For total area, split the integral where the graph crosses the axis.
- **Using the power rule for \(n = -1\),** which would divide by zero. Use \(\ln|x|\) instead.
- **Subtracting the wrong way round.** It's \(F(b) - F(a)\): upper limit minus lower limit.

## A short history

**Archimedes** found the area under a parabola around 250 BC by filling it with ever-smaller triangles, the earliest integral. In the 1600s Cavalieri and Fermat summed "indivisibles". **Newton** and **Leibniz** discovered the fundamental theorem, turning area problems into antiderivative problems; Leibniz gave us the \(\int\) sign. In the 1850s Bernhard Riemann defined the integral rigorously as a limit of sums, which is why those rectangle sums are called Riemann sums.

Try integration with Archimedes, Newton or Leibniz among Sippa's [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me a function and let me estimate the area under it with four rectangles, then show me how the exact integral compares."

> "Quiz me on basic antiderivatives. If I forget +C, don't tell me directly; ask me to differentiate my answer to check."

> "Explain the fundamental theorem of calculus using a car's speed and distance, then ask me to apply it to a new example."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard textbook definitions (OpenStax Calculus Volume 1, chapter 5) and checked for accuracy. Every worked example, including the rectangle estimates, was verified by calculation.",
  faq: [
    {
      q: "What is an integral in simple terms?",
      a: "An integral adds up lots of tiny pieces of a changing quantity to get a total. On a graph, the definite integral is the area under the curve between two points.",
    },
    {
      q: "What is the difference between a definite and an indefinite integral?",
      a: "A definite integral has upper and lower limits and gives a number, such as an area. An indefinite integral has no limits and gives a family of functions, written with + C.",
    },
    {
      q: "Why do we add + C to integrals?",
      a: "Because the derivative of any constant is zero, many functions share the same derivative. The + C stands for all of them.",
    },
    {
      q: "Is integration the opposite of differentiation?",
      a: "Yes. The fundamental theorem of calculus shows that integrating and differentiating undo each other, which is why you can find areas using antiderivatives.",
    },
    {
      q: "What is the integral of x²?",
      a: "x³/3 + C. As a definite integral from 0 to 3 it equals 9.",
    },
    {
      q: "What are integrals used for in real life?",
      a: "Finding distance from speed, volumes of objects, work done by forces, probabilities from distributions, and total drug exposure in medicine.",
    },
  ],
  sources: [
    { label: "OpenStax Calculus Volume 1", url: "https://openstax.org/details/books/calculus-volume-1" },
    { label: "Integral (Wolfram MathWorld)", url: "https://mathworld.wolfram.com/Integral.html" },
    { label: "Khan Academy: Calculus 1", url: "https://www.khanacademy.org/math/calculus-1" },
  ],
  related: ["what-is-calculus", "what-is-a-derivative", "what-is-a-limit-in-calculus"],
};
