import type { Guide } from "./types";

export const whatIsALogarithm: Guide = {
  slug: "what-is-a-logarithm",
  kind: "explainer",
  title: "What Is a Logarithm? Logs Explained Simply",
  seoTitle: "What Is a Logarithm? Logs Explained With Examples",
  description:
    "What a logarithm is, how it undoes exponents, the log rules, natural log ln, change of base and how to solve exponential equations, with worked examples.",
  keyword: "what is a logarithm",
  keywords: [
    "what is a logarithm",
    "logarithms explained",
    "log rules",
    "natural log",
    "what is ln",
    "how to solve exponential equations",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "A logarithm answers one question: what power do I need? Once that clicks, the rules, the natural log and exponential equations all fall into place.",
  body: String.raw`
## What is a logarithm?

A **logarithm** tells you which exponent you need to raise a base to in order to get a number. In symbols:

\[ \log_b x = y \quad\Longleftrightarrow\quad b^y = x \]

So \(\log_2 8 = 3\), because \(2^3 = 8\). And \(\log_{10} 1000 = 3\), because \(10^3 = 1000\). A logarithm is simply the **inverse** of an exponential: exponents build numbers up, logs ask how many steps it took.

## The intuition: counting multiplications

Ask: "How many times do I multiply 2 by itself to reach 32?" The answer, 5, is \(\log_2 32\). Logarithms count repeated multiplication, in the same way that division counts repeated subtraction.

That's why logs turn huge ranges into manageable ones. The numbers 10, 100, 1,000 and 1,000,000 have base-10 logs of just 1, 2, 3 and 6. This is exactly how the **Richter scale** for earthquakes, the **decibel** scale for sound and the **pH** scale in chemistry work: each step is a multiplication, not an addition.

## Common bases: log, ln and log₂

- \(\log_{10} x\), often written just \(\log x\): the **common logarithm**, used in science and on most calculators.
- \(\ln x = \log_e x\): the **natural logarithm**, with base \(e \approx 2.71828\). It's the natural choice in calculus, growth and decay.
- \(\log_2 x\): the **binary logarithm**, everywhere in computer science (bits, algorithm running times; see [Big O notation](/guides/big-o-notation)).

## The rules of logarithms

Because logs are exponents, they follow the exponent laws, turned around:

\[ \log_b(xy) = \log_b x + \log_b y \]

\[ \log_b\!\left(\frac{x}{y}\right) = \log_b x - \log_b y \]

\[ \log_b(x^n) = n\log_b x \]

And two special values: \(\log_b 1 = 0\) (since \(b^0 = 1\)) and \(\log_b b = 1\).

The first rule is the big idea historically: logarithms turn **multiplication into addition**. Before calculators, scientists multiplied large numbers by looking up their logs in tables, adding them, and converting back.

## Change of base

Most calculators only have \(\log\) and \(\ln\) buttons. To compute a log in any other base, use:

\[ \log_b x = \frac{\ln x}{\ln b} = \frac{\log x}{\log b} \]

For example, \(\log_2 10 = \dfrac{\ln 10}{\ln 2} \approx \dfrac{2.3026}{0.6931} \approx 3.3219\).

## Worked example: solving an exponential equation

Solve \(2^x = 20\).

1. **The unknown is in the exponent**, so take a logarithm of both sides. Any base works; use \(\ln\): \(\ln(2^x) = \ln 20\).
2. **Bring the exponent down** with the power rule: \(x \ln 2 = \ln 20\).
3. **Divide:** \(x = \dfrac{\ln 20}{\ln 2} \approx \dfrac{2.9957}{0.6931} \approx 4.32\).
4. **Check:** \(2^{4.32} \approx 20\) ✓. It makes sense, since \(2^4 = 16\) and \(2^5 = 32\).

The same method answers real questions: how long until an investment doubles, or how many half-lives until a radioactive sample drops below a threshold (see [what radioactivity is](/guides/what-is-radioactivity)).

## Where logarithms show up

- **Science scales:** pH, decibels, the Richter and moment-magnitude scales, star brightness.
- **Finance:** compound interest and doubling time.
- **Biology and medicine:** population growth, drug half-life.
- **Computer science:** binary search takes about \(\log_2 n\) steps; that's why it's fast.
- **Data:** log scales on graphs make exponential growth look like a straight line.

## Exponents and logarithms side by side

Every exponent fact can be rewritten as a logarithm fact, and back. The table shows the same statement both ways.

| Exponent form | Logarithm form |
| --- | --- |
| \(2^{3} = 8\) | \(\log_2 8 = 3\) |
| \(10^{-1} = 0.1\) | \(\log_{10} 0.1 = -1\) |
| \(e^{0} = 1\) | \(\ln 1 = 0\) |
| \(5^{1/2} = \sqrt{5}\) | \(\log_5 \sqrt{5} = \tfrac{1}{2}\) |

If you can switch between the two columns quickly, most logarithm problems become exponent problems you already know how to solve.

## What the graph looks like

The graph of \(y = \log_b x\) (for \(b > 1\)) has a recognisable shape:

- It passes through \((1, 0)\), because \(b^{0} = 1\), and through \((b, 1)\).
- It's only defined for \(x > 0\). You can't take the log of zero or a negative number.
- As \(x\) approaches 0, the curve drops towards \(-\infty\), hugging the \(y\)-axis (a vertical asymptote).
- It keeps rising but ever more slowly. Going from 10 to 100 to 1,000 adds only 1 each time to \(\log_{10} x\).

The log graph is the exponential graph \(y = b^{x}\) reflected in the line \(y = x\), because the two functions undo each other. That slow growth is exactly why log scales are useful: they squeeze huge ranges, like a sound 1,000 times more intense being only 30 decibels louder, onto a readable axis.

## Test yourself

1. **\(\log_3 81 = ?\)** Since \(3^4 = 81\), the answer is 4.
2. **\(\log_{10} 0.01 = ?\)** Since \(10^{-2} = 0.01\), the answer is \(-2\). Logs of numbers between 0 and 1 are negative.
3. **Simplify \(\log 5 + \log 20\).** By the product rule, it's \(\log 100 = 2\).
4. **How long does money take to double at 7% a year?** Solve \(1.07^t = 2\): \(t = \dfrac{\ln 2}{\ln 1.07} \approx 10.2\) years. This is where the "rule of 72" comes from: \(72 / 7 \approx 10.3\).
5. **Rewrite \(e^y = 9\) as a log.** \(y = \ln 9 \approx 2.197\).

If you got stuck on one, go back to the definition: a logarithm is just the missing exponent.

## Common mistakes

- **\(\log(x + y) \neq \log x + \log y\).** The sum rule is for the log of a *product*, not a sum.
- **\(\dfrac{\log x}{\log y} \neq \log\dfrac{x}{y}\).** Dividing logs is change of base, not the quotient rule.
- **Logs of zero or negative numbers.** \(\log_b x\) is only defined for \(x > 0\) (in real numbers).
- **Mixing up which button is which.** \(\ln\) is base \(e\); \(\log\) on most calculators is base 10.

## A short history

The Scottish mathematician **John Napier** published logarithms in 1614 to speed up the enormous calculations of astronomy and navigation. **Henry Briggs** soon produced base-10 tables, which **Johannes Kepler** used in his work on planetary orbits. The natural logarithm and the number \(e\) were later developed by mathematicians including **Leonhard Euler**, who gave \(e\) its name. Kepler and Euler are both among our [Math tutors](/app/explore?tag=Mathematics) and [Physics tutors](/app/explore?tag=Physics).

## Practise it with an AI tutor

> "Quiz me on converting between log form and exponent form. Start easy, with log₂ 16, and get harder."

> "Give me three exponential equations like 3^x = 50. Let me solve them and check each step."

> "Explain why log(xy) = log x + log y using exponent rules. Ask me questions instead of telling me."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard algebra references (OpenStax Algebra and Trigonometry) and checked by recomputing every value, including log₂ 10 ≈ 3.3219 and ln 20 / ln 2 ≈ 4.32.",
  faq: [
    {
      q: "What is a logarithm in simple terms?",
      a: "A logarithm tells you the power you need. log₂ 8 = 3 because 2 to the power 3 is 8.",
    },
    {
      q: "What is the difference between log and ln?",
      a: "log usually means base 10, and ln means the natural logarithm, base e ≈ 2.718.",
    },
    {
      q: "What are the rules of logarithms?",
      a: "log(xy) = log x + log y, log(x/y) = log x − log y, and log(xⁿ) = n log x. Also, log of 1 is 0 and log_b b is 1.",
    },
    {
      q: "Why are logarithms useful?",
      a: "They undo exponents, so they solve equations with the unknown in the power, and they compress huge ranges into small, readable scales.",
    },
    {
      q: "Can you take the log of a negative number?",
      a: "Not in real numbers. Logarithms are only defined for positive inputs.",
    },
    {
      q: "How do you solve an exponential equation?",
      a: "Take a logarithm of both sides, bring the exponent down with the power rule, and divide. For 2^x = 20, x = ln 20 / ln 2 ≈ 4.32.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Algebra and Trigonometry",
      url: "https://openstax.org/details/books/algebra-and-trigonometry-2e",
    },
    { label: "Britannica: Logarithm", url: "https://www.britannica.com/science/logarithm" },
    { label: "Wolfram MathWorld: Logarithm", url: "https://mathworld.wolfram.com/Logarithm.html" },
  ],
  related: ["eulers-identity", "how-to-solve-quadratic-equations", "big-o-notation"],
};
