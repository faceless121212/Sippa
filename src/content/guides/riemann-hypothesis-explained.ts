import type { Guide } from "./types";

export const riemannHypothesisExplained: Guide = {
  slug: "riemann-hypothesis-explained",
  kind: "explainer",
  title: "The Riemann Hypothesis Explained Simply",
  seoTitle: "Riemann Hypothesis Explained Simply (and Why It Matters)",
  description:
    "The Riemann hypothesis explained in plain English: primes, the zeta function, what the zeros are, why it's unproven and the $1 million Clay prize.",
  keyword: "riemann hypothesis",
  keywords: [
    "riemann hypothesis",
    "riemann hypothesis explained",
    "riemann zeta function",
    "millennium prize problems",
    "what is the riemann hypothesis",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "It's the most famous unsolved problem in mathematics, it's worth a million dollars, and at heart it's a question about how the prime numbers are spread out.",
  body: String.raw`
## What is the Riemann hypothesis?

**The Riemann hypothesis is the conjecture, made by Bernhard Riemann in 1859, that every "non-trivial" zero of the Riemann zeta function has real part exactly 1/2.** If it's true, the prime numbers are distributed as regularly as they possibly could be.

It has **not been proved or disproved**. It is one of the seven Millennium Prize Problems announced by the Clay Mathematics Institute in 2000, each carrying a prize of $1 million.

## The intuition: how are the primes spread out?

A [prime number](/guides/what-is-a-prime-number) is a whole number greater than 1 whose only divisors are 1 and itself: 2, 3, 5, 7, 11, 13… Primes thin out as numbers grow, but irregularly. Sometimes two are neighbours (like 11 and 13); sometimes there are long gaps.

Write \(\pi(x)\) for the number of primes up to \(x\). (Here \(\pi\) is just a name, not 3.14.) As a teenager in the 1790s, **Carl Friedrich Gauss** noticed that primes near \(x\) appear with a density of roughly \(1/\ln x\), which suggests

\[ \pi(x) \approx \frac{x}{\ln x}. \]

This became the **prime number theorem**, proved in 1896 by Jacques Hadamard and Charles de la Vallée Poussin. It says the approximation gets better in relative terms as \(x\) grows. The Riemann hypothesis is about the next question: **how big is the error?**

## The zeta function

**Leonhard Euler** studied the sum

\[ \zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s} = 1 + \frac{1}{2^s} + \frac{1}{3^s} + \frac{1}{4^s} + \cdots \]

and in 1737 discovered that it can also be written as a product over the primes:

\[ \zeta(s) = \prod_{p \text{ prime}} \frac{1}{1 - p^{-s}}. \]

That identity is the bridge: a fact about all whole numbers on the left, a fact about primes on the right.

Riemann's insight in his 1859 paper "On the Number of Primes Less Than a Given Magnitude" was to let \(s\) be a **complex number**, \(s = \sigma + it\), and extend \(\zeta(s)\) to (almost) the whole complex plane. He then showed that the error in counting primes is controlled by the points where \(\zeta(s) = 0\), its **zeros**.

## The zeros: trivial and non-trivial

- **Trivial zeros:** \(\zeta(s) = 0\) at \(s = -2, -4, -6, \ldots\). These are well understood.
- **Non-trivial zeros:** all the others. They are known to lie in the "critical strip", where the real part is between 0 and 1.

The Riemann hypothesis says that every non-trivial zero lies exactly on the **critical line**, real part \(\tfrac{1}{2}\):

\[ \zeta(s) = 0 \text{ and } 0 < \operatorname{Re}(s) < 1 \;\Longrightarrow\; \operatorname{Re}(s) = \tfrac{1}{2}. \]

The first non-trivial zero is at about \(s = \tfrac{1}{2} + 14.1347i\). Computers have checked trillions of zeros, and every one found so far lies on the line. But checking examples can never prove a statement about infinitely many zeros.

## Worked example: feeling the prime count

Count the primes and compare with Gauss's estimate:

| \(x\) | \(\pi(x)\) (actual) | \(x / \ln x\) |
|---|---|---|
| 100 | 25 | about 21.7 |
| 1,000 | 168 | about 144.8 |

The estimate is in the right ballpark but undercounts. Better approximations exist (the logarithmic integral), and if the Riemann hypothesis is true, the error in the best one is guaranteed to be no larger than roughly \(\sqrt{x}\,\ln x\). That's as small as anyone could hope for.

A sideways taste of the zeta function: Euler showed in 1734 that

\[ \zeta(2) = 1 + \frac{1}{4} + \frac{1}{9} + \frac{1}{16} + \cdots = \frac{\pi^2}{6} \approx 1.6449, \]

this time with the usual \(\pi\). Adding the first 100,000 terms already gives 1.64492.

## Why it matters

- **Hundreds of theorems** in number theory begin "Assuming the Riemann hypothesis…". A proof would confirm them all at once; a counterexample would topple many.
- It would give the sharpest possible control over how primes are distributed.
- Prime numbers underpin public-key cryptography, though a proof wouldn't by itself break encryption. That's a common myth.

## Common misconceptions

- **"It's been solved."** Several claimed proofs, some from famous mathematicians, have appeared over the years. None has been accepted by the mathematical community.
- **"Computers have proved it."** They've verified a huge but finite number of zeros. A proof must cover infinitely many.
- **"It's about finding primes."** It's about how primes are distributed on average, not a formula that produces them.
- **Mixing up the two π's.** \(\pi(x)\) counts primes; \(\pi \approx 3.14159\) is the circle constant.

## A short history

Euler's product formula (1737) linked sums to primes. Gauss conjectured the prime number theorem in the 1790s. Riemann, Gauss's student at Göttingen, wrote his only paper on number theory in 1859, just eight pages, and stated the hypothesis almost in passing. David Hilbert placed it on his famous list of 23 problems in 1900, and the Clay Institute named it a Millennium Prize Problem in 2000.

Sippa has AI portrayals of Euler and Gauss among its [Math tutors](/app/explore?tag=Mathematics). They can walk you through the ideas their work started. For more people behind the story, see [famous mathematicians](/guides/famous-mathematicians).

## Practise it with an AI tutor

> "Explain the Riemann hypothesis to me in three levels: for a 12-year-old, for a first-year student, and for someone who knows complex numbers."
>
> "Help me count the primes below 200 by hand and compare the result with x / ln x. Don't give me the answer first."
>
> "Walk me through why Euler's product formula is true, one step at a time, checking that I follow."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the Clay Mathematics Institute's problem description and standard number-theory references; prime counts and the zeta(2) value were checked in Python.",
  faq: [
    {
      q: "What is the Riemann hypothesis in simple terms?",
      a: "A conjecture that all the important zeros of the Riemann zeta function lie on one line. If true, prime numbers are spread out as evenly as possible.",
    },
    {
      q: "Has the Riemann hypothesis been proven?",
      a: "No. It remains unproven, and no claimed proof has been accepted.",
    },
    {
      q: "What is the prize for solving the Riemann hypothesis?",
      a: "The Clay Mathematics Institute offers $1 million for a correct, published and accepted proof (or disproof). It is one of seven Millennium Prize Problems.",
    },
    {
      q: "Why is the Riemann hypothesis important?",
      a: "It controls the error in counting primes, and many results in number theory are proved assuming it.",
    },
    {
      q: "What is the Riemann zeta function?",
      a: "The function ζ(s) = 1 + 1/2^s + 1/3^s + …, extended to complex numbers s. Euler showed it can be written as a product over all primes.",
    },
    {
      q: "Would solving the Riemann hypothesis break encryption?",
      a: "Not directly. Encryption relies on the difficulty of factoring large numbers, which the hypothesis does not address.",
    },
  ],
  sources: [
    {
      label: "The Riemann Hypothesis (Clay Mathematics Institute)",
      url: "https://www.claymath.org/millennium/riemann-hypothesis/",
    },
    {
      label: "Riemann Hypothesis (Wolfram MathWorld)",
      url: "https://mathworld.wolfram.com/RiemannHypothesis.html",
    },
    {
      label: "Riemann hypothesis (Britannica)",
      url: "https://www.britannica.com/science/Riemann-hypothesis",
    },
  ],
  related: ["what-is-a-prime-number", "famous-mathematicians", "eulers-identity"],
};
