import type { Guide } from "./types";

export const chainRuleExplained: Guide = {
  slug: "chain-rule-explained",
  kind: "explainer",
  title: "The Chain Rule Explained: How to Differentiate Composite Functions",
  seoTitle: "Chain Rule Explained: Formula, Steps and Examples",
  description:
    "What the chain rule is, why it works, and how to use it step by step to differentiate composite functions, with worked examples and related rates.",
  keyword: "chain rule",
  keywords: [
    "chain rule",
    "chain rule calculus",
    "chain rule formula",
    "chain rule examples",
    "how to use the chain rule",
    "derivative of composite function",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "The chain rule is how you differentiate a function inside another function, like sin(x²) or (3x² + 1)⁵. It's the most-used rule in calculus, and it comes down to one idea: rates multiply.",
  body: String.raw`
## What is the chain rule?

The **chain rule** tells you how to find the derivative of a **composite function**, a function inside another function. If \(y = f(g(x))\), then

\[ \frac{d}{dx}\, f(g(x)) = f'(g(x)) \cdot g'(x) \]

In words: **differentiate the outside function (leaving the inside alone), then multiply by the derivative of the inside.** If you're new to derivatives, start with [what a derivative is](/guides/what-is-a-derivative).

## The intuition: rates multiply

Imagine three gears. Gear A turns 2 times for every turn of gear B, and gear B turns 3 times for every turn of gear C. How fast does A turn compared with C? \(2 \times 3 = 6\) times.

The chain rule is exactly this. If \(y\) depends on \(u\), and \(u\) depends on \(x\), then the rate at which \(y\) changes with \(x\) is the product of the two rates. In **Leibniz notation**, it looks almost like cancelling fractions:

\[ \frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} \]

Derivatives aren't really fractions, but this notation is why the rule is so easy to remember.

## How to use the chain rule, step by step

1. **Spot the inside function.** Ask: "What's being plugged into something else?" Call it \(u\).
2. **Rewrite** the function in terms of \(u\).
3. **Differentiate the outside** with respect to \(u\).
4. **Multiply** by \(du/dx\), the derivative of the inside.
5. **Substitute back** for \(u\) and simplify.

## Worked examples

**Example 1.** Differentiate \(y = (3x^{2} + 1)^{5}\).

1. Inside: \(u = 3x^{2} + 1\), so \(y = u^{5}\).
2. Outside derivative: \(\dfrac{dy}{du} = 5u^{4}\).
3. Inside derivative: \(\dfrac{du}{dx} = 6x\).
4. Multiply and substitute: \(\dfrac{dy}{dx} = 5(3x^{2} + 1)^{4} \cdot 6x = 30x(3x^{2} + 1)^{4}\).

**Example 2.** Differentiate \(y = \sin(x^{2})\).

The outside is \(\sin\), the inside is \(x^{2}\). The derivative of \(\sin u\) is \(\cos u\), and the derivative of \(x^{2}\) is \(2x\):

\[ \frac{dy}{dx} = \cos(x^{2}) \cdot 2x = 2x\cos(x^{2}) \]

**Example 3.** Differentiate \(y = e^{3x}\).

\[ \frac{dy}{dx} = e^{3x} \cdot 3 = 3e^{3x} \]

**Example 4.** Differentiate \(y = \sqrt{1 + x^{2}} = (1 + x^{2})^{1/2}\).

\[ \frac{dy}{dx} = \tfrac{1}{2}(1 + x^{2})^{-1/2} \cdot 2x = \frac{x}{\sqrt{1 + x^{2}}} \]

**Example 5 (a chain of three).** Differentiate \(y = \sin^{3}(2x)\), which means \((\sin 2x)^{3}\).

Work from the outside in, multiplying a derivative for each layer: the cube, then the sine, then the \(2x\).

\[ \frac{dy}{dx} = 3\sin^{2}(2x) \cdot \cos(2x) \cdot 2 = 6\sin^{2}(2x)\cos(2x) \]

## The chain rule in the real world: related rates

The chain rule connects rates of change that depend on each other. Suppose a circular ripple spreads so that its radius grows at 2 cm/s. How fast is its area growing when the radius is 5 cm?

1. Area: \(A = \pi r^{2}\).
2. Differentiate with respect to time using the chain rule: \(\dfrac{dA}{dt} = 2\pi r \cdot \dfrac{dr}{dt}\).
3. Substitute \(r = 5\) and \(dr/dt = 2\): \(\dfrac{dA}{dt} = 2\pi(5)(2) = 20\pi \approx 62.8\) cm²/s.

The chain rule also powers machine learning: **backpropagation**, the algorithm that trains neural networks, is the chain rule applied through many layers.

## Common mistakes

- **Forgetting to multiply by the inside derivative.** The derivative of \(\sin(x^{2})\) is not \(\cos(x^{2})\). You need the extra \(2x\).
- **Differentiating the inside too early.** In step 3, the inside stays exactly as it is: \(5(3x^{2}+1)^{4}\), not \(5(6x)^{4}\).
- **Missing a layer.** In \(\sin^{3}(2x)\) there are three layers, so three factors.
- **Using the chain rule on a product.** \(x^{2}\sin x\) is a product, not a composition; it needs the product rule.
- **Mixing up the order.** \(\sin(x^{2})\) and \(\sin^{2}(x)\) are different functions with different derivatives.

## Checking your answer numerically

You can test any derivative with a calculator. Take Example 1 at \(x = 1\). The chain rule says the slope is \(30(1)(3 + 1)^{4} = 30 \cdot 256 = 7680\).

Now estimate it directly: evaluate the function just either side of 1 and divide the change by the gap.

\[ \frac{f(1.001) - f(0.999)}{0.002} \approx 7680.06 \]

The two agree, so the derivative is right. If you forget the inside derivative \(6x\), you'd predict 1280, which is far off. This check takes a minute and catches most chain rule slips.

## The chain rule in prime notation

Leibniz notation, \(\dfrac{dy}{dx} = \dfrac{dy}{du} \cdot \dfrac{du}{dx}\), is easiest to remember. Many textbooks also write it with primes:

\[ \big(f(g(x))\big)' = f'(g(x)) \cdot g'(x) \]

Read it as "the derivative of the outside, evaluated at the inside, times the derivative of the inside". For \(f(u) = u^{5}\) and \(g(x) = 3x^{2} + 1\), that is \(5(3x^{2}+1)^{4} \cdot 6x\), the same answer as Example 1. Both notations say the same thing; use whichever makes the layers clearer to you.

## Practice problems

Try each one, then check the answer.

1. \(y = (2x - 5)^{3}\). **Answer:** \(6(2x - 5)^{2}\).
2. \(y = \cos(4x)\). **Answer:** \(-4\sin(4x)\).
3. \(y = \ln(x^{2} + 1)\). **Answer:** \(\dfrac{2x}{x^{2} + 1}\).
4. \(y = e^{x^{2}}\). **Answer:** \(2x\,e^{x^{2}}\).
5. \(y = (x^{3} + 2x)^{-2}\). **Answer:** \(-2(x^{3} + 2x)^{-3}(3x^{2} + 2)\).

If one went wrong, name the outside and inside functions out loud before differentiating again.

## A short history

The chain rule is as old as calculus itself. An early form appears in **Gottfried Wilhelm Leibniz**'s notes from 1676, and his \(dy/dx\) notation makes the rule look natural. It then appeared in the first calculus textbook, by Guillaume de l'Hôpital in 1696. **Isaac Newton** developed calculus independently, and the long dispute over who came first is told in [who invented calculus](/guides/who-invented-calculus). You can ask [Leibniz](/app/c/gottfried-leibniz) to explain his notation, or [Newton](/app/c/isaac-newton) about rates of change; both are among our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me ten chain rule problems, from (2x + 1)^3 up to nested trig and exponentials. Ask me to name the inside function before I differentiate."

> "I keep forgetting to multiply by the inside derivative. Quiz me in a way that catches that mistake."

> "Explain why the chain rule works using the gear analogy, then show me a related-rates problem and let me set it up."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard calculus references (OpenStax Calculus Volume 1, Section 3.6) and checked by re-deriving each example by hand and confirming the related-rates value 20π ≈ 62.8 numerically.",
  faq: [
    {
      q: "What is the chain rule in simple terms?",
      a: "To differentiate a function inside another function, differentiate the outside one, keep the inside the same, then multiply by the derivative of the inside.",
    },
    {
      q: "What is the chain rule formula?",
      a: "d/dx f(g(x)) = f′(g(x)) · g′(x). In Leibniz notation, dy/dx = dy/du · du/dx.",
    },
    {
      q: "When do you use the chain rule?",
      a: "Whenever one function is plugged into another, such as (3x² + 1)⁵, sin(x²), e^(3x) or √(1 + x²).",
    },
    {
      q: "What is the derivative of sin(x²)?",
      a: "2x cos(x²): the derivative of sin is cos, times the derivative of x², which is 2x.",
    },
    {
      q: "What is the difference between the chain rule and the product rule?",
      a: "The chain rule is for a function inside a function, like sin(x²). The product rule is for two functions multiplied, like x² sin x.",
    },
    {
      q: "Who discovered the chain rule?",
      a: "An early form appears in Gottfried Wilhelm Leibniz's notes from 1676, as part of his development of calculus.",
    },
  ],
  sources: [
    { label: "OpenStax: Calculus Volume 1", url: "https://openstax.org/details/books/calculus-volume-1" },
    { label: "Wolfram MathWorld: Chain rule", url: "https://mathworld.wolfram.com/ChainRule.html" },
    {
      label: "Khan Academy: Differential calculus",
      url: "https://www.khanacademy.org/math/differential-calculus",
    },
  ],
  related: ["what-is-a-derivative", "what-is-calculus", "who-invented-calculus"],
};
