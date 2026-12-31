import type { Guide } from "./types";

export const whatIsALimitInCalculus: Guide = {
  slug: "what-is-a-limit-in-calculus",
  kind: "explainer",
  title: "What Is a Limit in Calculus? Explained With Examples",
  seoTitle: "What Is a Limit in Calculus? Simple Explanation",
  description:
    "A limit is the value a function approaches as its input gets closer to a point. Learn the notation, how to evaluate limits and why calculus needs them.",
  keyword: "what is a limit in calculus",
  keywords: [
    "what is a limit in calculus",
    "limits explained",
    "limit definition",
    "how to find limits",
    "one-sided limits",
    "limits calculus examples",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Limits are the foundation the whole of calculus stands on. They let you talk precisely about 'getting closer and closer' without ever arriving, which is exactly what you need to define speed at an instant or the area under a curve.",
  body: String.raw`
## What is a limit?

**A limit is the value that a function gets closer and closer to as its input approaches a particular number.** It describes where the function is heading, not necessarily where it actually is.

We write:

\[ \lim_{x \to a} f(x) = L \]

which reads "the limit of \(f(x)\) as \(x\) approaches \(a\) equals \(L\)". It means you can make \(f(x)\) as close to \(L\) as you like by taking \(x\) close enough to \(a\), but not equal to it.

## The intuition: walking towards a wall

Imagine walking halfway to a wall, then halfway again, then halfway again. You never touch it, but your distance from the wall heads towards 0. The limit of your distance is 0, even though you never get there.

Limits capture this idea of a *destination*. That's why they matter: the derivative is the limit of average speeds over shrinking time intervals, and the integral is the limit of sums of thinner and thinner rectangles.

## A worked example: a hole in a graph

Consider

\[ f(x) = \frac{x^2 - 4}{x - 2} \]

At \(x = 2\) this gives \(\tfrac{0}{0}\), which is undefined. So what's happening near 2? Try values close to it:

| x | 1.9 | 1.99 | 1.999 | 2.001 | 2.01 | 2.1 |
|---|---|---|---|---|---|---|
| f(x) | 3.9 | 3.99 | 3.999 | 4.001 | 4.01 | 4.1 |

From both sides the values approach 4. Algebra confirms it: factor the top as \((x - 2)(x + 2)\), cancel \((x - 2)\) (allowed, because \(x \neq 2\)), and you're left with \(x + 2\), which approaches 4. So

\[ \lim_{x \to 2} \frac{x^2 - 4}{x - 2} = 4 \]

The function has a hole at \(x = 2\), but its limit there is perfectly well defined.

## How to evaluate limits

Try these methods in order:

1. **Direct substitution.** If plugging in the value gives a real number, that's usually the limit. For example, \(\lim_{x \to 3} (x^2 + 1) = 10\).
2. **Factor and cancel.** If you get \(\tfrac{0}{0}\), factor and cancel the common term, as in the example above.
3. **Rationalise.** For square roots, multiply by the conjugate.
4. **Use known limits.** A famous one is
\[ \lim_{x \to 0} \frac{\sin x}{x} = 1 \]
(with \(x\) in radians). At \(x = 0.1\) the ratio is about 0.99833, and at \(x = 0.01\) it's 0.99998.
5. **Limits at infinity.** For \(\tfrac{3x^2 + 1}{x^2 - 5}\) as \(x \to \infty\), divide top and bottom by \(x^2\) and the limit is 3.

## One-sided limits and when limits don't exist

Sometimes a function heads to different values from the left and right. The **left-hand limit** \(\lim_{x \to a^-}\) approaches from below; the **right-hand limit** \(\lim_{x \to a^+}\) approaches from above. The two-sided limit exists only if both agree.

A limit fails to exist when:

- the left and right limits differ (a jump, like a step function);
- the function grows without bound (like \(\tfrac{1}{x}\) near 0, which shoots to \(+\infty\) from the right and \(-\infty\) from the left);
- the function oscillates forever (like \(\sin(1/x)\) near 0).

## Limits and continuity

A function is **continuous** at a point if you can draw its graph through that point without lifting your pen. Limits make that precise: \(f\) is continuous at \(a\) when three things hold.

1. \(f(a)\) is defined.
2. \(\lim_{x \to a} f(x)\) exists.
3. The two are equal: \(\lim_{x \to a} f(x) = f(a)\).

Polynomials, \(\sin x\), \(\cos x\) and \(e^x\) are continuous everywhere, which is why direct substitution works for them. The function \(\tfrac{x^2 - 4}{x - 2}\) above fails the first condition at \(x = 2\): it has a "removable discontinuity", a hole you could fill by defining \(f(2) = 4\).

## Common mistakes

- **Thinking the limit must equal the function's value.** The limit describes the approach. A function can have a hole, or a different value, at the point itself.
- **Treating \(\tfrac{0}{0}\) as 0 or 1.** It's an "indeterminate form": the answer depends on the function, so you need algebra to find it.
- **Using degrees in trig limits.** \(\tfrac{\sin x}{x} \to 1\) only works in radians.
- **Checking one side only.** Always make sure both sides agree.

## A short history of limits

Ancient Greek thinkers wrestled with the idea of the infinitely small. Zeno's paradoxes asked how you can ever finish a journey made of infinitely many halves. **Archimedes** used limiting arguments to find areas. **Newton** and **Leibniz** built calculus on intuitive ideas of vanishing quantities, which critics like Bishop Berkeley attacked as vague.

The rigorous definition came in the 19th century. Augustin-Louis Cauchy put limits at the centre of calculus in the 1820s, and Karl Weierstrass gave the precise "epsilon–delta" definition taught in university courses today.

You can explore how Newton and Leibniz thought about vanishing quantities with Sippa's [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me six limits, including a 0/0 case, a limit at infinity and one that doesn't exist. Let me try each one and only give hints."

> "Explain the epsilon–delta definition of a limit with a picture in words, then ask me to find a delta for a simple linear function."

> "Make a table of values with me to estimate a limit, then show me the algebra that confirms it."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard textbook definitions (OpenStax Calculus Volume 1, chapter 2) and checked for accuracy. Every table value and worked example was verified by calculation.",
  faq: [
    {
      q: "What is a limit in simple terms?",
      a: "A limit is the value a function approaches as its input gets closer to a certain number. It describes where the function is heading, even if it never reaches that point.",
    },
    {
      q: "Why do we need limits in calculus?",
      a: "Derivatives and integrals are both defined as limits: the derivative is the limit of average rates of change, and the integral is the limit of sums of rectangles.",
    },
    {
      q: "Can a limit exist if the function is undefined at that point?",
      a: "Yes. For example, (x² − 4)/(x − 2) is undefined at x = 2, but its limit as x approaches 2 is 4.",
    },
    {
      q: "When does a limit not exist?",
      a: "When the left-hand and right-hand limits differ, when the function grows without bound, or when it oscillates without settling down.",
    },
    {
      q: "What does 0/0 mean in limits?",
      a: "It's an indeterminate form: it tells you that direct substitution failed, not what the limit is. Use factoring, rationalising or known limits to find the actual value.",
    },
    {
      q: "What is the limit of sin x / x as x approaches 0?",
      a: "1, when x is measured in radians. It's one of the most important limits in calculus, used to find the derivative of sine.",
    },
  ],
  sources: [
    { label: "OpenStax Calculus Volume 1", url: "https://openstax.org/details/books/calculus-volume-1" },
    { label: "Limit (Wolfram MathWorld)", url: "https://mathworld.wolfram.com/Limit.html" },
    { label: "Khan Academy: Calculus 1", url: "https://www.khanacademy.org/math/calculus-1" },
  ],
  related: ["what-is-calculus", "what-is-a-derivative", "is-calculus-hard", "nth-term-test-for-divergence"],
};
