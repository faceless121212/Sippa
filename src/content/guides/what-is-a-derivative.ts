import type { Guide } from "./types";

export const whatIsADerivative: Guide = {
  slug: "what-is-a-derivative",
  kind: "explainer",
  title: "What Is a Derivative? Meaning, Formula and Examples",
  seoTitle: "What Is a Derivative? Calculus Explained Simply",
  description:
    "A derivative measures how fast a function changes: the slope of its graph at a point. See the definition, the power rule and worked examples.",
  keyword: "what is a derivative",
  keywords: [
    "what is a derivative",
    "derivative definition",
    "derivative meaning",
    "how to find the derivative",
    "power rule",
    "derivative examples",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "The derivative is the first big idea of calculus. It turns 'how steep is this curve?' and 'how fast is this changing?' into a number you can calculate, for any function, at any point.",
  body: String.raw`
## What is a derivative?

**A derivative tells you how fast a function is changing at a single point.** Geometrically, it's the slope of the tangent line to the function's graph at that point.

If \(f(x)\) is a function, its derivative is written \(f'(x)\) ("f prime of x") or \(\tfrac{df}{dx}\). For example, the derivative of \(f(x) = x^2\) is \(f'(x) = 2x\). At \(x = 3\) the curve has slope 6; at \(x = -1\) it has slope \(-2\).

## The intuition: instantaneous speed

Average speed is easy: distance divided by time. If you drive 120 km in 2 hours, your average speed is 60 km/h. But your speedometer shows something different: your speed *right now*, at one instant.

How can you have a speed at an instant, when no time passes? The derivative's answer: measure the average speed over a shorter and shorter interval, and see what value it approaches. That approached value is the instantaneous rate of change. This "approaching" is a [limit](/guides/what-is-a-limit-in-calculus).

## The formal definition

The slope between two points on a curve, \(x\) and \(x + h\), is "rise over run":

\[ \frac{f(x + h) - f(x)}{h} \]

The derivative is what this slope approaches as the gap \(h\) shrinks to zero:

\[ f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h} \]

This is called the definition of the derivative, or differentiating "from first principles".

## Worked example from first principles

Find the slope of \(f(x) = x^2\) at \(x = 3\).

1. Set up the slope between \(x = 3\) and \(x = 3 + h\):
\[ \frac{(3 + h)^2 - 9}{h} = \frac{9 + 6h + h^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h \]
2. Let \(h\) shrink: with \(h = 0.1\) the slope is 6.1, with \(h = 0.01\) it's 6.01, with \(h = 0.001\) it's 6.001.
3. As \(h \to 0\), the slope approaches **6**. So \(f'(3) = 6\).

## The shortcut rules

You don't do limits every time. Mathematicians have proved rules that give the answer directly.

- **Power rule:** \(\dfrac{d}{dx} x^n = n x^{n-1}\). So \(x^2 \to 2x\), \(x^5 \to 5x^4\) and \(\sqrt{x} = x^{1/2} \to \tfrac{1}{2}x^{-1/2}\).
- **Constants disappear:** the derivative of 7 is 0, because a flat line has zero slope.
- **Constant multiples and sums:** differentiate each term separately.
- **Product, quotient and chain rules** handle functions multiplied, divided or nested inside each other.

**Example:** differentiate \(f(x) = 3x^4 - 5x + 2\).

\[ f'(x) = 3 \cdot 4x^3 - 5 + 0 = 12x^3 - 5 \]

**Example with motion:** a ball's height is \(h(t) = 20t - 4.9t^2\) metres. Its velocity is \(h'(t) = 20 - 9.8t\). At \(t = 2\) s it's moving up at \(20 - 19.6 = 0.4\) m/s. It stops rising when \(h'(t) = 0\), at \(t \approx 2.04\) s, which is the top of its flight.

## Derivatives of common functions

| Function | Derivative |
|---|---|
| \(c\) (a constant) | \(0\) |
| \(x^n\) | \(n x^{n-1}\) |
| \(e^x\) | \(e^x\) |
| \(a^x\) | \(a^x \ln a\) |
| \(\ln x\) | \(\tfrac{1}{x}\) |
| \(\sin x\) | \(\cos x\) |
| \(\cos x\) | \(-\sin x\) |
| \(\tan x\) | \(\sec^2 x\) |

The exponential \(e^x\) is special: it's the only function (up to a constant multiple) that equals its own derivative, which is why it appears whenever something grows in proportion to its size.

## What derivatives are used for

- **Finding maximums and minimums:** set the derivative to zero. Businesses use this to find the price that maximises profit; engineers use it to minimise material.
- **Physics:** velocity is the derivative of position, and acceleration is the derivative of velocity.
- **Machine learning:** training adjusts millions of parameters in the direction the derivative says reduces error (gradient descent).
- **Economics:** "marginal cost" is the derivative of total cost.

## Common mistakes

- **Forgetting that constants differentiate to 0.** The derivative of \(x^2 + 10\) is \(2x\), not \(2x + 10\).
- **Misapplying the power rule to exponentials.** The derivative of \(2^x\) is not \(x \cdot 2^{x-1}\); it's \(2^x \ln 2\).
- **Treating a derivative as a value, not a function.** \(f'(x) = 2x\) is a whole function; \(f'(3) = 6\) is one value of it.
- **Dropping the chain rule.** The derivative of \((3x + 1)^2\) is \(2(3x + 1) \cdot 3\), not just \(2(3x + 1)\).

## A short history

Fermat found tangent lines and maxima in the 1630s. **Isaac Newton** called derivatives "fluxions" and wrote them with a dot, \(\dot{x}\), which physicists still use for time derivatives. **Gottfried Wilhelm Leibniz** wrote \(\tfrac{dy}{dx}\), the notation that won out. Lagrange introduced \(f'(x)\) in the late 1700s, and Cauchy made the limit definition rigorous in the 1820s. See [who invented calculus](/guides/who-invented-calculus).

You can practise derivatives with AI portrayals of Newton, Leibniz and Euler among Sippa's [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me five derivatives to find, getting harder each time. Check each answer and, if I'm wrong, ask me a question that points to my mistake instead of telling me."

> "Make me derive the derivative of x³ from first principles, one algebra step at a time."

> "Show me a graph-based question where I estimate the slope at a point, then compare it with the exact derivative."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard textbook definitions (OpenStax Calculus Volume 1, chapter 3) and checked for accuracy. Every worked example was verified by calculation.",
  faq: [
    {
      q: "What is a derivative in simple terms?",
      a: "A derivative is the rate at which something changes at a particular moment, like your speed at one instant. On a graph, it's the slope of the curve at a point.",
    },
    {
      q: "What is the formula for a derivative?",
      a: "f′(x) = the limit as h approaches 0 of [f(x + h) − f(x)] ÷ h. In practice you use rules such as the power rule, d/dx xⁿ = n·xⁿ⁻¹.",
    },
    {
      q: "What is the derivative of x²?",
      a: "2x. By the power rule, bring the 2 down and reduce the power by one.",
    },
    {
      q: "What is the derivative of a constant?",
      a: "Zero. A constant doesn't change, so its graph is a flat line with slope 0.",
    },
    {
      q: "What is the difference between a derivative and an integral?",
      a: "A derivative measures the rate of change; an integral adds up accumulated change, or area. The fundamental theorem of calculus shows they undo each other.",
    },
    {
      q: "What are derivatives used for in real life?",
      a: "Finding speeds and accelerations, maximising profit or minimising cost, modelling growth rates, and training machine-learning models by gradient descent.",
    },
  ],
  sources: [
    { label: "OpenStax Calculus Volume 1", url: "https://openstax.org/details/books/calculus-volume-1" },
    { label: "Derivative (Wolfram MathWorld)", url: "https://mathworld.wolfram.com/Derivative.html" },
    { label: "Khan Academy: Calculus 1", url: "https://www.khanacademy.org/math/calculus-1" },
  ],
  related: ["what-is-calculus", "what-is-a-limit-in-calculus", "what-is-an-integral"],
};
