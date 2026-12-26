import type { Guide } from "./types";

export const howToSolveQuadraticEquations: Guide = {
  slug: "how-to-solve-quadratic-equations",
  kind: "explainer",
  title: "How to Solve Quadratic Equations: Factoring, Formula and Completing the Square",
  seoTitle: "How to Solve Quadratic Equations (4 Methods)",
  description:
    "How to solve quadratic equations by factoring, the quadratic formula, completing the square and graphing, with worked examples and the mistakes to avoid.",
  keyword: "how to solve quadratic equations",
  keywords: [
    "how to solve quadratic equations",
    "quadratic formula",
    "solving quadratic equations",
    "completing the square",
    "factoring quadratics",
    "discriminant",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Every quadratic equation can be solved, and there are only four techniques you need. Here's how each one works and how to pick the fastest.",
  body: String.raw`
## What is a quadratic equation?

A **quadratic equation** is an equation where the highest power of the unknown is 2. Written in standard form it looks like this:

\[ ax^2 + bx + c = 0, \qquad a \neq 0 \]

Solving it means finding the values of \(x\), called the **roots**, that make the left side equal zero. A quadratic has at most two real roots.

## The intuition: where a curve touches the ground

The graph of \(y = ax^2 + bx + c\) is a **parabola**, the U-shaped curve a thrown ball traces. The roots are where the parabola crosses the \(x\)-axis. That's why there can be two roots (it crosses twice), one root (it just touches), or no real roots (it floats above or below the axis). Keep that picture in mind and the rules below will make sense.

## Method 1: Factoring

If you can write the quadratic as a product of two brackets, each bracket gives a root, because a product is zero only when one of its factors is zero.

**Example.** Solve \(x^2 - 5x + 6 = 0\).

1. Find two numbers that **multiply** to \(c = 6\) and **add** to \(b = -5\). They are \(-2\) and \(-3\).
2. Factor: \((x - 2)(x - 3) = 0\).
3. Set each factor to zero: \(x = 2\) or \(x = 3\).
4. Check: \(2^2 - 5(2) + 6 = 0\) ✓ and \(3^2 - 5(3) + 6 = 0\) ✓.

Factoring is the fastest method when it works, but many quadratics don't factor neatly over the integers.

## Method 2: The quadratic formula

The quadratic formula always works:

\[ x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} \]

**Example.** Solve \(2x^2 + 3x - 2 = 0\). Here \(a = 2\), \(b = 3\), \(c = -2\).

1. Compute the part under the root: \(b^2 - 4ac = 9 - 4(2)(-2) = 9 + 16 = 25\).
2. Take the square root: \(\sqrt{25} = 5\).
3. Plug in: \(x = \dfrac{-3 \pm 5}{4}\).
4. So \(x = \dfrac{2}{4} = \dfrac{1}{2}\) or \(x = \dfrac{-8}{4} = -2\).

## The discriminant tells you how many roots to expect

The expression under the square root, \(\Delta = b^2 - 4ac\), is called the **discriminant**.

| Discriminant | Roots | What the parabola does |
|---|---|---|
| \(\Delta > 0\) | Two different real roots | Crosses the \(x\)-axis twice |
| \(\Delta = 0\) | One repeated real root | Touches the axis at its vertex |
| \(\Delta < 0\) | No real roots (two complex roots) | Never reaches the axis |

Checking the discriminant first saves time: if it's a perfect square, the quadratic factors nicely.

## Method 3: Completing the square

Completing the square rewrites the quadratic so that \(x\) appears only once, inside a squared bracket. It's also how the quadratic formula is derived.

**Example.** Solve \(x^2 + 6x + 5 = 0\).

1. Move the constant: \(x^2 + 6x = -5\).
2. Take half of the \(x\)-coefficient, square it, and add it to both sides: half of 6 is 3, and \(3^2 = 9\). So \(x^2 + 6x + 9 = 4\).
3. The left side is now a perfect square: \((x + 3)^2 = 4\).
4. Take square roots, remembering both signs: \(x + 3 = \pm 2\).
5. So \(x = -1\) or \(x = -5\).

This method also gives you the **vertex** of the parabola: \(y = (x + 3)^2 - 4\) has its lowest point at \((-3, -4)\).

## Method 4: Graphing

Plot \(y = ax^2 + bx + c\) and read off where it crosses the \(x\)-axis. A graphing calculator or Desmos makes this instant, and it's an excellent way to check an algebraic answer. It's only exact when the roots are tidy numbers.

## Which method should you use?

- **Factoring** first, if you can spot the numbers within a few seconds.
- **The quadratic formula** whenever factoring isn't obvious. It never fails.
- **Completing the square** when you need the vertex form, or the question asks for it.
- **Graphing** to check, or to estimate roots quickly.

## Common mistakes

- **Not setting the equation to zero first.** \(x^2 + 3x = 10\) must become \(x^2 + 3x - 10 = 0\) before you factor or use the formula.
- **Sign errors with \(-b\).** If \(b = -7\), then \(-b = +7\).
- **Squaring a negative \(b\) wrongly.** \((-7)^2 = 49\), not \(-49\).
- **Dividing only part of the numerator by \(2a\).** The whole expression \(-b \pm \sqrt{\Delta}\) is divided by \(2a\).
- **Forgetting the \(\pm\)** when taking a square root, and losing a root.

## A short history

Babylonian scribes solved problems equivalent to quadratic equations around 4,000 years ago, using a geometric version of completing the square. In the 9th century, the Persian mathematician **al-Khwarizmi** wrote a systematic treatment of these equations; the word "algebra" comes from the title of his book. The fully general formula, with negative and complex roots accepted, took centuries more to settle. Today you can explore these methods with mathematicians like Euler and Gauss among our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me five quadratics: two that factor, two that need the formula and one with no real roots. Let me solve them and check each step."

> "Explain why the quadratic formula works by completing the square on ax² + bx + c = 0. Ask me to do each step."

> "I always mess up the signs in the quadratic formula. Quiz me with negative b and c values."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard algebra references (OpenStax Algebra and Trigonometry) and checked by recomputing every worked example.",
  faq: [
    {
      q: "What is the quadratic formula?",
      a: "For ax² + bx + c = 0, x = (−b ± √(b² − 4ac)) / 2a. It solves every quadratic equation.",
    },
    {
      q: "What is the easiest way to solve a quadratic equation?",
      a: "Try factoring first. If you can't find two numbers that multiply to c and add to b within a few seconds, use the quadratic formula.",
    },
    {
      q: "What does the discriminant tell you?",
      a: "b² − 4ac tells you how many real roots there are: two if it's positive, one if it's zero, and none if it's negative.",
    },
    {
      q: "Can a quadratic equation have no solution?",
      a: "It can have no real solutions when the discriminant is negative. It still has two complex solutions.",
    },
    {
      q: "Why do quadratics have two answers?",
      a: "A parabola can cross the x-axis in two places, and a square root has a positive and a negative value, which is why the formula has ±.",
    },
    {
      q: "When should I complete the square?",
      a: "When you need the vertex form of a parabola, or a question asks for that method. It is also how the quadratic formula is derived.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Algebra and Trigonometry",
      url: "https://openstax.org/details/books/algebra-and-trigonometry-2e",
    },
    {
      label: "Wolfram MathWorld: Quadratic Equation",
      url: "https://mathworld.wolfram.com/QuadraticEquation.html",
    },
    { label: "Britannica: Quadratic equation", url: "https://www.britannica.com/science/quadratic-equation" },
  ],
  related: ["how-to-solve-systems-of-equations", "what-is-a-logarithm", "how-to-get-better-at-math"],
};
