import type { Guide } from "./types";

export const nthTermTestForDivergence: Guide = {
  slug: "nth-term-test-for-divergence",
  kind: "howto",
  title: "The Nth Term Test for Divergence (The Divergence Test), Explained",
  seoTitle: "Nth Term Test for Divergence: Examples and Traps",
  description:
    "The nth term (divergence) test: if the terms don't go to 0, the series diverges. Worked limits, the harmonic series trap, and how to write it up on the AP exam.",
  keyword: "nth term test for divergence",
  keywords: [
    "nth term test for divergence",
    "divergence test",
    "nth term test",
    "divergence test calculus",
    "test for divergence",
    "nth term divergence test examples",
    "does the divergence test prove convergence",
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  dek: "The divergence test is the quickest check in the whole series chapter, and the one students misuse most. It can tell you a series diverges. It can never tell you a series converges. Here's why, with the limits worked out and the traps that cost marks.",
  body: String.raw`
## The test in one line

**The nth term test for divergence says: if the terms of a series don't approach 0, the series diverges.** In symbols,

\[ \text{if } \lim_{n \to \infty} a_n \neq 0 \text{ (or the limit doesn't exist), then } \sum a_n \text{ diverges.} \]

"The nth term test", "the divergence test" and "the nth term test for divergence" are the same test. Different textbooks just use different names.

## The part everyone gets wrong

If the limit **is** 0, the test tells you **nothing**. The series might converge, or it might diverge. You need a different test.

Read that twice, because it's the single most common mistake in the series unit. Terms shrinking to zero is *necessary* for a series to converge, but it isn't *enough*.

Here are two series whose terms both go to 0:

\[ \sum_{n=1}^{\infty} \frac{1}{n^2} = 1 + \frac{1}{4} + \frac{1}{9} + \cdots \quad \text{converges (to } \pi^2/6\text{)} \]

\[ \sum_{n=1}^{\infty} \frac{1}{n} = 1 + \frac{1}{2} + \frac{1}{3} + \cdots \quad \text{diverges} \]

Same verdict from the nth term test (inconclusive), completely different behaviour. The first was summed by Leonhard Euler in the 1730s, the famous Basel problem. The second is the harmonic series, and it deserves a closer look.

## Why the harmonic series diverges even though its terms go to 0

Watch the partial sums of \(1 + \tfrac12 + \tfrac13 + \cdots\):

| Terms added | Partial sum |
|---|---|
| 10 | 2.93 |
| 100 | 5.19 |
| 1,000 | 7.49 |
| 1,000,000 | 14.39 |

It grows painfully slowly. You need 12,367 terms just to pass 10. But it never stops growing. Here's the classic argument, which goes back to the medieval mathematician Nicole Oresme: group the terms so each group adds up to at least \(\tfrac12\).

\[ 1 + \frac12 + \underbrace{\left(\frac13 + \frac14\right)}_{> \frac14 + \frac14 = \frac12} + \underbrace{\left(\frac15 + \frac16 + \frac17 + \frac18\right)}_{> 4 \times \frac18 = \frac12} + \cdots \]

You can keep making groups worth more than \(\tfrac12\) forever, and infinitely many halves add up to infinity. The terms get small, but not fast enough.

The picture to remember: each step is shorter than the last, but the steps never get short enough to stop you walking off to infinity.

## Why the test works

Write \(S_n\) for the sum of the first \(n\) terms. Then the nth term is the difference between two partial sums:

\[ a_n = S_n - S_{n-1} \]

If the series converges to some number \(S\), both \(S_n\) and \(S_{n-1}\) approach \(S\), so

\[ \lim_{n \to \infty} a_n = S - S = 0 \]

So a convergent series *must* have terms going to 0. Flip that around (the contrapositive) and you get the test: terms not going to 0 means the series can't converge.

## How to use it: three steps

1. **Identify \(a_n\)**, the formula after the \(\sum\).
2. **Find \(\lim_{n \to \infty} a_n\).** This is a sequence limit, so all your [limit techniques](/guides/what-is-a-limit-in-calculus) apply: divide by the highest power, L'Hôpital's rule, known limits.
3. **Conclude.** Limit not 0, or doesn't exist: diverges. Limit equals 0: inconclusive, try another test.

## Worked examples

### Example 1: a rational function

\[ \sum_{n=1}^{\infty} \frac{3n^2 + 1}{5n^2 - 2n} \]

Divide top and bottom by \(n^2\):

\[ \lim_{n \to \infty} \frac{3 + \frac{1}{n^2}}{5 - \frac{2}{n}} = \frac{3}{5} \neq 0 \]

The series **diverges** by the nth term test. You're adding numbers close to 0.6 forever.

### Example 2: the one that looks like it shrinks

\[ \sum_{n=1}^{\infty} n \sin\!\left(\frac{1}{n}\right) \]

The \(\sin(1/n)\) part goes to 0, so it's tempting to say "inconclusive". But it's multiplied by \(n\), which goes to infinity. Substitute \(x = 1/n\), so \(x \to 0^+\):

\[ \lim_{x \to 0^+} \frac{\sin x}{x} = 1 \neq 0 \]

So the series **diverges**. (Try it: \(100 \sin(0.01) \approx 0.99998\).)

### Example 3: a famous limit in disguise

\[ \sum_{n=1}^{\infty} \left(1 + \frac{1}{n}\right)^n \]

This limit is the definition of \(e\):

\[ \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e \approx 2.718 \neq 0 \]

The series **diverges**.

### Example 4: a limit that doesn't exist

\[ \sum_{n=1}^{\infty} (-1)^n \frac{n}{n+1} \]

The size of each term heads to 1, but the sign keeps flipping, so the terms bounce between values near \(-1\) and near \(+1\). The limit doesn't exist, which also counts as "not 0". The series **diverges**.

### Example 5: inconclusive

\[ \sum_{n=1}^{\infty} \frac{\ln n}{n} \]

By L'Hôpital's rule, \(\lim \frac{\ln n}{n} = \lim \frac{1/n}{1} = 0\). The nth term test is **inconclusive**. (This series does diverge, but you'd show that with the comparison test, since \(\frac{\ln n}{n} > \frac1n\) for \(n \geq 3\), or with the integral test.)

## How to write it on the AP Calculus BC exam

Graders want the limit and the conclusion, connected by the name of the test. A full-credit sentence looks like:

> Since \(\lim_{n \to \infty} \frac{3n^2+1}{5n^2-2n} = \frac35 \neq 0\), the series diverges by the nth term test.

Two things lose marks:

- **Writing "converges by the nth term test".** That's never a valid conclusion, and graders treat it as a conceptual error.
- **Skipping the limit.** "The terms don't go to zero" without showing the limit usually isn't enough.

On multiple-choice questions, the nth term test is often the fastest way to rule out answer choices: if a series' terms clearly don't shrink to 0, cross it off as divergent and move on.

## Where it fits among the series tests

Think of it as the first thing you check, not the last. A sensible order when you meet a new series:

1. **Nth term test**: do the terms go to 0? If not, you're done: it diverges.
2. **Recognise a type**: geometric series (\(|r| < 1\) converges) or p-series (\(p > 1\) converges).
3. **Compare** with a known series (direct or limit comparison).
4. **Ratio test** for factorials and exponentials, **alternating series test** for \((-1)^n\), **integral test** when \(a_n\) is easy to integrate.

## Common mistakes

- **"The limit is 0, so it converges."** The big one. Zero means inconclusive.
- **Taking the limit of the partial sums instead of the terms.** The test is about \(a_n\), not \(S_n\).
- **Missing a hidden factor**, like the \(n\) in \(n \sin(1/n)\).
- **Forgetting that "doesn't exist" counts.** An oscillating limit like \((-1)^n\) means divergence too.

## Practise it with an AI tutor

The test is quick; the limits are where people slip. Try asking:

> Give me ten series. For each, I'll find the limit of the terms and say "diverges" or "inconclusive". Check my limits and push back if I claim anything converges by the nth term test.

> Quiz me on AP-style series questions that mix the nth term test with geometric and p-series.

You can work through series with Euler or Leibniz among our [Math tutors](/app/explore?tag=Mathematics).

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Studied the top-ranking explanations (Khan Academy, Paul's Online Notes, Albert.io) and the statement on Wikipedia. Every limit was checked by hand and numerically, and the harmonic partial sums (including the 12,367-term threshold for passing 10) were computed in code.",
  faq: [
    {
      q: "Are the nth term test and the divergence test the same?",
      a: "Yes. 'Nth term test', 'divergence test' and 'nth term test for divergence' are three names for the same test: if the terms don't approach 0, the series diverges.",
    },
    {
      q: "What does the divergence test tell you?",
      a: "Only one thing: if lim aₙ is not 0 (or doesn't exist), the series diverges. If the limit is 0, it tells you nothing, and you need another test.",
    },
    {
      q: "Can the nth term test prove a series converges?",
      a: "No, never. The harmonic series 1 + 1/2 + 1/3 + … has terms that go to 0 but still diverges. Writing 'converges by the nth term test' is marked as an error.",
    },
    {
      q: "How do you do the nth term test for divergence?",
      a: "Take the formula after the sigma, find its limit as n goes to infinity, and compare with 0. Not 0 or doesn't exist: the series diverges. Equal to 0: inconclusive.",
    },
    {
      q: "Is the series of 1/(2n) divergent?",
      a: "Yes. Its terms go to 0, so the nth term test is inconclusive, but 1/(2n) is half the harmonic series, and half of an infinite sum is still infinite. It diverges.",
    },
    {
      q: "Does an alternating series pass the nth term test if the terms go to 0?",
      a: "It means the nth term test is inconclusive, not that the series converges. For alternating series, use the alternating series test, which needs the terms to decrease to 0.",
    },
  ],
  sources: [
    {
      label: "Paul's Online Notes: Convergence/Divergence of Series",
      url: "https://tutorial.math.lamar.edu/Classes/CalcII/ConvergenceOfSeries.aspx",
    },
    { label: "Wikipedia: Nth-term test", url: "https://en.wikipedia.org/wiki/Nth-term_test" },
    {
      label: "Wikipedia: Harmonic series (mathematics)",
      url: "https://en.wikipedia.org/wiki/Harmonic_series_(mathematics)",
    },
  ],
  related: ["what-is-a-limit-in-calculus", "what-is-calculus", "is-calculus-hard", "what-is-an-integral"],
};
