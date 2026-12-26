import type { Guide } from "./types";

export const eulersIdentity: Guide = {
  slug: "eulers-identity",
  kind: "explainer",
  title: "Euler's Identity Explained: Why e^(iπ) + 1 = 0",
  seoTitle: "Euler's Identity Explained: Why e^(iπ) + 1 = 0",
  description:
    "Euler's identity, e^(iπ) + 1 = 0, explained step by step: what each part means, why it's true via Euler's formula, and why it's so admired.",
  keyword: "euler's identity",
  keywords: [
    "euler's identity",
    "euler's formula",
    "e^(i pi) + 1 = 0",
    "most beautiful equation",
    "euler's identity explained",
    "eulers identity proof",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Five of the most important numbers in mathematics, linked by one short equation. Here's what Euler's identity says, why it's true, and why mathematicians love it.",
  body: String.raw`
## What is Euler's identity?

**Euler's identity** is the equation

\[ e^{i\pi} + 1 = 0 \]

It connects five fundamental constants in a single line:

- \(e \approx 2.71828\), the base of natural logarithms and growth;
- \(i\), the imaginary unit, defined by \(i^2 = -1\);
- \(\pi \approx 3.14159\), the ratio of a circle's circumference to its diameter;
- \(1\), the multiplicative identity;
- \(0\), the additive identity.

It also uses three basic operations once each: addition, multiplication and exponentiation. That economy is why it's often called the most beautiful equation in mathematics.

## The intuition: exponentials that rotate

How can raising a number to an *imaginary* power make sense? The key is to think of complex numbers as points on a plane: the real part goes left–right and the imaginary part goes up–down.

Ordinary exponential growth, \(e^x\), stretches a quantity. An imaginary exponent, \(e^{i\theta}\), does something different: it **rotates**. The number \(e^{i\theta}\) is the point on the unit circle at angle \(\theta\) (in radians) from the positive real axis.

Rotate by \(\pi\) radians, half a turn, and you land on \(-1\). That's the whole identity: \(e^{i\pi} = -1\), so \(e^{i\pi} + 1 = 0\).

## Euler's formula: the general version

The identity is a special case of **Euler's formula**:

\[ e^{i\theta} = \cos\theta + i\sin\theta \]

This says the point \(e^{i\theta}\) has real part \(\cos\theta\) and imaginary part \(\sin\theta\), exactly the coordinates of a point on the unit circle (see our guide to [trigonometry](/guides/what-is-trigonometry)).

Now set \(\theta = \pi\):

\[ e^{i\pi} = \cos\pi + i\sin\pi = -1 + i \cdot 0 = -1 \]

Add 1 to both sides and you have Euler's identity.

## Worked example: other angles

Euler's formula gives the value of \(e^{i\theta}\) for any angle.

1. **Quarter turn,** \(\theta = \pi/2\): \(\cos(\pi/2) + i\sin(\pi/2) = 0 + i \cdot 1 = i\). So \(e^{i\pi/2} = i\).
2. **Full turn,** \(\theta = 2\pi\): \(\cos 2\pi + i \sin 2\pi = 1\). So \(e^{2\pi i} = 1\), and you're back where you started.
3. **A surprise:** since \(i = e^{i\pi/2}\), we get \(i^i = (e^{i\pi/2})^i = e^{i^2\pi/2} = e^{-\pi/2} \approx 0.2079\), a real number. (Strictly, \(i^i\) has infinitely many values; this is the principal one.)

## Why is Euler's formula true?

The cleanest explanation uses **power series**, infinite polynomials that equal these functions:

\[ e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} + \cdots \]

Substitute \(x = i\theta\) and use \(i^2 = -1\), \(i^3 = -i\), \(i^4 = 1\):

\[ e^{i\theta} = \left(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \cdots\right) + i\left(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \cdots\right) \]

The first bracket is exactly the series for \(\cos\theta\), and the second is the series for \(\sin\theta\). So \(e^{i\theta} = \cos\theta + i\sin\theta\).

There's also a calculus argument: \(f(\theta) = e^{-i\theta}(\cos\theta + i\sin\theta)\) has derivative zero and \(f(0) = 1\), so it equals 1 for every \(\theta\).

## Why does it matter?

Euler's identity is beautiful, but Euler's formula is the workhorse.

- **Electrical engineering** describes alternating currents as rotating complex numbers (phasors).
- **Signal processing** and the Fourier transform break sounds and images into \(e^{i\omega t}\) waves.
- **Quantum mechanics** writes wavefunctions with complex exponentials.
- **Trigonometry** becomes easy: identities like \(\cos(a + b)\) fall out of multiplying exponentials.

## Common mistakes

- **Using degrees.** The formula needs radians: \(e^{i\cdot 180}\) is not \(-1\); \(e^{i\pi}\) is.
- **Treating \(i\) like a real number in exponent rules.** Rules like \((a^b)^c = a^{bc}\) can fail for complex numbers, which is why \(i^i\) has many values.
- **Thinking it's a coincidence.** The identity follows inevitably from the definitions of \(e\), \(i\) and \(\pi\).

## Test yourself

Try these before reading the answers.

1. **What is \(e^{3\pi i}\)?** Three half-turns is the same as one half-turn, so it's \(-1\).
2. **What is \(e^{-i\pi/2}\)?** A quarter-turn clockwise lands on \(-i\).
3. **Multiply \(e^{i\pi/3}\) by \(e^{i\pi/6}\).** Exponents add, so you get \(e^{i\pi/2} = i\). In pictures, a 60° rotation followed by a 30° rotation is a 90° rotation. This "angles add when you multiply" property is what makes complex exponentials so useful for anything that spins or oscillates.
4. **What is the magnitude of \(e^{i\theta}\)?** Always 1, because \(\cos^2\theta + \sin^2\theta = 1\). Every value lies on the unit circle.

If those felt natural, you understand the identity better than most people who can recite it.

## Using Euler's formula: trig identities for free

Euler's formula turns trigonometry into algebra. Since \(e^{2i\theta} = (e^{i\theta})^{2}\), we can write

\[ \cos 2\theta + i\sin 2\theta = (\cos\theta + i\sin\theta)^{2} = \cos^{2}\theta - \sin^{2}\theta + 2i\sin\theta\cos\theta \]

Match the real parts and the imaginary parts on each side and two double-angle formulas drop out at once:

\[ \cos 2\theta = \cos^{2}\theta - \sin^{2}\theta, \qquad \sin 2\theta = 2\sin\theta\cos\theta \]

The same trick with \(e^{i(a+b)} = e^{ia}e^{ib}\) gives the angle-addition formulas. Many students find this easier than memorising them.

## Roots of unity

Euler's formula also answers "which numbers, raised to the power \(n\), give 1?" Since \(e^{2\pi i} = 1\), the answers are

\[ z = e^{2\pi i k / n}, \quad k = 0, 1, \ldots, n - 1 \]

These \(n\) points sit evenly spaced around the unit circle, like the vertices of a regular polygon. For \(n = 3\), the cube roots of 1 are

\[ 1, \quad -\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}i, \quad -\tfrac{1}{2} - \tfrac{\sqrt{3}}{2}i \]

Roots of unity are the foundation of the fast Fourier transform, the algorithm behind audio compression, image processing and much of modern signal processing.

## A short history

**Leonhard Euler** published the formula \(e^{ix} = \cos x + i\sin x\) in his *Introductio in analysin infinitorum* in 1748. Roger Cotes had found an equivalent logarithmic result decades earlier. Interestingly, there's no record of Euler writing the famous form \(e^{i\pi} + 1 = 0\) himself; it became popular later. Euler was astonishingly prolific: he introduced the notation \(e\), \(i\) and \(f(x)\), and popularised \(\pi\). You can ask him about it among our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Help me see why e^(iθ) traces a circle. Ask me to compute e^(iθ) for θ = 0, π/2, π and 3π/2 and plot the points."

> "Walk me through the power-series proof of Euler's formula one step at a time. Make me do the i² substitutions."

> "Use Euler's formula to derive the formula for cos(a + b). Give me hints only."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard complex-analysis references (MathWorld, Britannica) and checked numerically, including e^(iπ) = −1 and i^i ≈ 0.2079.",
  faq: [
    {
      q: "What is Euler's identity?",
      a: "Euler's identity is e^(iπ) + 1 = 0. It links the constants e, i, π, 1 and 0 in one equation.",
    },
    {
      q: "What is the difference between Euler's identity and Euler's formula?",
      a: "Euler's formula, e^(iθ) = cos θ + i sin θ, holds for every angle. Euler's identity is the special case θ = π.",
    },
    {
      q: "Why is Euler's identity called the most beautiful equation?",
      a: "It connects five fundamental constants from different areas of maths using addition, multiplication and exponentiation exactly once each.",
    },
    {
      q: "How do you prove Euler's identity?",
      a: "Substitute iθ into the power series for e^x and separate real and imaginary parts, which gives cos θ + i sin θ. Then set θ = π.",
    },
    {
      q: "Did Euler discover Euler's identity?",
      a: "Euler published the general formula in 1748. The identity follows from it, though there's no record of him writing that exact form.",
    },
    {
      q: "What is i to the power of i?",
      a: "Its principal value is e^(−π/2), about 0.2079, a real number. In full, i^i has infinitely many real values.",
    },
  ],
  sources: [
    { label: "Wolfram MathWorld: Euler Formula", url: "https://mathworld.wolfram.com/EulerFormula.html" },
    { label: "Britannica: Euler's formula", url: "https://www.britannica.com/science/Eulers-formula" },
    { label: "Britannica: Leonhard Euler", url: "https://www.britannica.com/biography/Leonhard-Euler" },
  ],
  related: ["what-is-trigonometry", "what-is-a-logarithm", "famous-mathematicians"],
};
