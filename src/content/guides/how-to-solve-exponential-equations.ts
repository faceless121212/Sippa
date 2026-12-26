import type { Guide } from "./types";

export const howToSolveExponentialEquations: Guide = {
  slug: "how-to-solve-exponential-equations",
  kind: "howto",
  title: "How to Solve Exponential Equations: 4 Methods With Examples",
  seoTitle: "How to Solve Exponential Equations (Step by Step)",
  description:
    "Four methods for solving exponential equations: matching bases, taking logs, using ln for base e, and substitution, with worked examples and a growth problem.",
  keyword: "how to solve exponential equations",
  keywords: [
    "how to solve exponential equations",
    "solving exponential equations",
    "exponential equations with logarithms",
    "exponential equations different bases",
    "solve for x in the exponent",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "An exponential equation has the unknown in the exponent, like 3^x = 50. There are only four techniques you need, and a quick look at the equation tells you which one to use.",
  body: String.raw`
## The short answer

To solve an exponential equation, **get the unknown out of the exponent**. If both sides can be written with the same base, set the exponents equal. If not, **take a logarithm of both sides** and use the power rule \(\log(a^{x}) = x\log a\) to bring \(x\) down. Everything else is algebra.

Before you start, it helps to be comfortable with [what a logarithm is](/guides/what-is-a-logarithm): a log is just the missing exponent.

## Method 1: Make the bases match

If both sides are powers of the same number, then the exponents must be equal:

\[ b^{m} = b^{n} \;\Rightarrow\; m = n \quad (b > 0,\; b \neq 1) \]

**Example 1.** Solve \(2^{x+1} = 32\).

1. Write 32 as a power of 2: \(32 = 2^{5}\).
2. So \(2^{x+1} = 2^{5}\), which means \(x + 1 = 5\).
3. \(x = 4\). Check: \(2^{5} = 32\) ✓.

**Example 2.** Solve \(9^{x} = 27\).

1. Both are powers of 3: \(9 = 3^{2}\) and \(27 = 3^{3}\).
2. \((3^{2})^{x} = 3^{3}\), so \(3^{2x} = 3^{3}\).
3. \(2x = 3\), so \(x = \tfrac{3}{2}\). Check: \(9^{1.5} = \sqrt{9}^{3} = 27\) ✓.

## Method 2: Take a logarithm of both sides

When the numbers aren't neat powers of a common base, use logs. Any base works, but \(\ln\) or \(\log_{10}\) are on every calculator.

**Example 3.** Solve \(3^{x} = 50\).

1. Take \(\ln\) of both sides: \(\ln(3^{x}) = \ln 50\).
2. Power rule: \(x\ln 3 = \ln 50\).
3. Divide: \(x = \dfrac{\ln 50}{\ln 3} \approx \dfrac{3.912}{1.0986} \approx 3.561\).
4. Check: \(3^{3.561} \approx 50\) ✓. Sensible, since \(3^{3} = 27\) and \(3^{4} = 81\).

**Example 4 (different bases on each side).** Solve \(5^{x} = 2^{x+3}\).

1. Take \(\ln\): \(x\ln 5 = (x+3)\ln 2\).
2. Expand: \(x\ln 5 = x\ln 2 + 3\ln 2\).
3. Collect the \(x\) terms: \(x(\ln 5 - \ln 2) = 3\ln 2\).
4. Solve: \(x = \dfrac{3\ln 2}{\ln 5 - \ln 2} = \dfrac{3\ln 2}{\ln 2.5} \approx 2.269\).

## Method 3: Base e, use the natural log

If the base is \(e\), the natural log undoes it directly, because \(\ln(e^{y}) = y\).

**Example 5.** Solve \(e^{2x} = 7\).

1. Take \(\ln\): \(2x = \ln 7\).
2. \(x = \dfrac{\ln 7}{2} \approx 0.973\).

If there's a coefficient, isolate the exponential first: for \(4e^{x} - 3 = 9\), add 3 and divide by 4 to get \(e^{x} = 3\), then \(x = \ln 3\).

## Method 4: Substitution (a hidden quadratic)

Some equations contain both \(b^{2x}\) and \(b^{x}\). Since \(b^{2x} = (b^{x})^{2}\), substitute \(u = b^{x}\).

**Example 6.** Solve \(4^{x} - 6 \cdot 2^{x} + 8 = 0\).

1. Note \(4^{x} = (2^{x})^{2}\). Let \(u = 2^{x}\): \(u^{2} - 6u + 8 = 0\).
2. Factor: \((u - 2)(u - 4) = 0\), so \(u = 2\) or \(u = 4\). (See [how to solve quadratic equations](/guides/how-to-solve-quadratic-equations).)
3. Back-substitute: \(2^{x} = 2 \Rightarrow x = 1\), and \(2^{x} = 4 \Rightarrow x = 2\).
4. Reject any \(u \le 0\): \(2^{x}\) is always positive, so \(2^{x} = -3\), say, has no solution.

## A real-world problem: compound growth

**How long does $1,000 take to grow to $1,500 at 5% interest per year?**

1. Model: \(1000(1.05)^{t} = 1500\).
2. Divide by 1000: \((1.05)^{t} = 1.5\).
3. Take logs: \(t = \dfrac{\ln 1.5}{\ln 1.05} \approx 8.31\) years.

The same steps work for population growth, cooling, and radioactive decay (see [half-life explained](/guides/half-life-explained)).

## Common mistakes

- **Taking the log of each term instead of each side.** \(\ln(2^{x} + 3) \neq x\ln 2 + \ln 3\). Isolate the exponential first.
- **Dividing exponents by bases.** From \(3^{x} = 50\), \(x\) is not \(50/3\).
- **Forgetting that \(b^{x} > 0\).** \(2^{x} = -4\) has no real solution.
- **Rounding too early.** Keep the full \(\ln\) values in your calculator until the last step.
- **Not checking.** Substitute your answer back; it takes ten seconds.

## Worked example: exponential decay

A patient takes 200 mg of a drug, and the body removes 15% of what remains each hour. When does the amount fall below 50 mg?

1. **Model:** each hour 85% remains, so the amount is \(200 \times 0.85^{t}\).
2. **Set up:** \(200 \times 0.85^{t} = 50\), so \(0.85^{t} = 0.25\).
3. **Take logs:** \(t \ln 0.85 = \ln 0.25\).
4. **Solve:** \(t = \dfrac{\ln 0.25}{\ln 0.85} \approx 8.53\) hours.

Both logarithms are negative, so the answer is positive, as it should be. Decay problems always look like this: isolate the power, then take a log.

## Check your answer

Substitute your answer back into the original equation. For the decay example, \(200 \times 0.85^{8.53} \approx 50.0\). It works. For substitution problems, check every solution and reject any that need \(b^{x}\) to be zero or negative, because an exponential is always positive.

## Practice problems

1. \(2^{x+1} = 32\). **Answer:** \(32 = 2^{5}\), so \(x + 1 = 5\) and \(x = 4\).
2. \(5^{x} = 20\). **Answer:** \(x = \dfrac{\ln 20}{\ln 5} \approx 1.861\).
3. \(e^{2x} = 7\). **Answer:** \(2x = \ln 7\), so \(x \approx 0.973\).
4. \(3 \cdot 4^{x} = 48\). **Answer:** divide first: \(4^{x} = 16\), so \(x = 2\).
5. \(4^{x} - 6 \cdot 2^{x} + 8 = 0\). **Answer:** let \(u = 2^{x}\). Then \(u^{2} - 6u + 8 = 0\), so \(u = 2\) or \(u = 4\), giving \(x = 1\) or \(x = 2\).

## Which method should I use?

| If the equation looks like… | Use |
| --- | --- |
| Both sides are powers of the same number | Match bases |
| One exponential equals a number | Take ln or log |
| Base \(e\) | Natural log |
| \(b^{2x}\) and \(b^{x}\) together | Substitution |

## Practise it with an AI tutor

> "Give me eight exponential equations, two for each method. Let me say which method fits before I solve."

> "I keep making mistakes when there are different bases on each side. Walk me through one, asking me to do each step."

> "Make up a compound-interest word problem, let me set up the exponential equation, and check my answer."

Logarithms were invented by John Napier and put to work by astronomers like [Kepler](/app/c/johannes-kepler); [Euler](/app/c/leonhard-euler) gave us \(e\). They're among our [Math tutors](/app/explore?tag=Mathematics).

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard algebra references (OpenStax Algebra and Trigonometry 2e, Section 6.6) and checked by recomputing every answer, including ln 50 / ln 3 ≈ 3.561, 3 ln 2 / ln 2.5 ≈ 2.269 and ln 1.5 / ln 1.05 ≈ 8.31.",
  faq: [
    {
      q: "How do you solve an exponential equation?",
      a: "Rewrite both sides with the same base and set the exponents equal, or take a logarithm of both sides and use the power rule to bring the exponent down.",
    },
    {
      q: "How do you solve exponential equations with different bases?",
      a: "Take ln of both sides, expand, collect the x terms on one side and factor out x. For 5^x = 2^(x+3), x = 3 ln 2 / (ln 5 − ln 2) ≈ 2.27.",
    },
    {
      q: "How do you solve 3^x = 50?",
      a: "Take logs: x = ln 50 / ln 3 ≈ 3.561.",
    },
    {
      q: "Can an exponential equation have no solution?",
      a: "Yes. b^x is always positive, so an equation like 2^x = −4 has no real solution.",
    },
    {
      q: "Should I use log or ln?",
      a: "Either works and gives the same answer. Use ln when the base is e, since ln(e^x) = x.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Algebra and Trigonometry 2e",
      url: "https://openstax.org/details/books/algebra-and-trigonometry-2e",
    },
    {
      label: "Khan Academy: Exponential and logarithmic functions",
      url: "https://www.khanacademy.org/math/algebra2",
    },
    {
      label: "Wolfram MathWorld: Exponential function",
      url: "https://mathworld.wolfram.com/ExponentialFunction.html",
    },
  ],
  related: ["what-is-a-logarithm", "how-to-solve-quadratic-equations", "half-life-explained"],
};
