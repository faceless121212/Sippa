import type { Guide } from "./types";

export const pascalsTriangle: Guide = {
  slug: "pascals-triangle",
  kind: "explainer",
  title: "Pascal's Triangle Explained: Patterns, Formula and Uses",
  seoTitle: "Pascal's Triangle Explained: Patterns and Uses",
  description:
    "What Pascal's triangle is, how to build it, the binomial coefficient formula, its hidden patterns and how it's used in probability and algebra. Worked examples.",
  keyword: "pascal's triangle",
  keywords: [
    "pascal's triangle",
    "pascals triangle",
    "pascal's triangle patterns",
    "binomial coefficients",
    "binomial theorem",
    "n choose k",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Start with a 1, add the two numbers above, repeat. That simple rule produces a triangle packed with patterns, from coin flips to the binomial theorem.",
  body: String.raw`
## What is Pascal's triangle?

**Pascal's triangle** is a triangular arrangement of numbers in which each number is the sum of the two numbers directly above it. The edges are all 1s. Here are the first rows, numbered from row 0:

| Row | Numbers |
|---|---|
| 0 | 1 |
| 1 | 1 1 |
| 2 | 1 2 1 |
| 3 | 1 3 3 1 |
| 4 | 1 4 6 4 1 |
| 5 | 1 5 10 10 5 1 |
| 6 | 1 6 15 20 15 6 1 |

To get row 6, add neighbouring pairs in row 5: \(1+5 = 6\), \(5+10 = 15\), \(10+10 = 20\), and so on, with 1s at each end.

## The intuition: counting paths

Imagine a ball dropping through a board of pegs (a Galton board). At each peg it bounces left or right. The number in each position of Pascal's triangle counts the **number of different paths** that lead there. To reach any spot, you must come from one of the two spots above, so the counts add. That's the whole reason the addition rule works.

## The formula: binomial coefficients

The entry in row \(n\), position \(k\) (counting from 0) is the **binomial coefficient** "\(n\) choose \(k\)":

\[ \binom{n}{k} = \frac{n!}{k!\,(n - k)!} \]

It counts how many ways there are to choose \(k\) items from \(n\), ignoring order. For example, row 5, position 2 is

\[ \binom{5}{2} = \frac{5!}{2!\,3!} = \frac{120}{2 \cdot 6} = 10 \]

which matches the table. The addition rule is written

\[ \binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k} \]

## Worked example: expanding a bracket

Pascal's triangle gives the coefficients in the **binomial theorem**. To expand \((a + b)^4\), read off row 4: 1, 4, 6, 4, 1.

1. Powers of \(a\) count down from 4 to 0; powers of \(b\) count up from 0 to 4.
2. Attach the coefficients from row 4:

\[ (a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4 \]

3. **Check** with \(a = b = 1\): the left side is \(2^4 = 16\), and the right is \(1 + 4 + 6 + 4 + 1 = 16\) ✓.

## Worked example: coin-flip probability

Toss a fair coin 5 times. What's the probability of exactly 2 heads?

1. The number of ways to choose which 2 of the 5 tosses are heads is \(\binom{5}{2} = 10\), from row 5.
2. The total number of outcomes is \(2^5 = 32\).
3. The probability is \(\dfrac{10}{32} = 0.3125\).

The whole of row 5 (1, 5, 10, 10, 5, 1) gives the counts for 0 to 5 heads. That's the **binomial distribution**, a cornerstone of [statistics](/guides/what-is-statistics).

## Patterns hidden in the triangle

- **Row sums are powers of 2:** row \(n\) adds up to \(2^n\). Row 6 sums to \(64\).
- **Symmetry:** each row reads the same forwards and backwards, because \(\binom{n}{k} = \binom{n}{n-k}\).
- **Counting numbers and triangular numbers:** the second diagonal is 1, 2, 3, 4, … and the third is 1, 3, 6, 10, 15, … (the triangular numbers).
- **Fibonacci numbers:** add the numbers along shallow diagonals and you get 1, 1, 2, 3, 5, 8, …
- **Powers of 11:** the first rows read as 1, 11, 121, 1331, 14641, which are \(11^0\) to \(11^4\) (after that, digits carry).
- **Sierpiński triangle:** shade the odd numbers and a fractal appears.
- **Primes:** if \(n\) is prime, every number in row \(n\) except the 1s is divisible by \(n\) (see [what a prime number is](/guides/what-is-a-prime-number)).

## Where Pascal's triangle is used

- **Probability and statistics:** counting outcomes, the binomial distribution.
- **Algebra:** expanding \((a + b)^n\) quickly.
- **Combinatorics:** "how many teams of 3 can you form from 10 players?" Answer: \(\binom{10}{3} = 120\).
- **Computer science:** counting paths in grids, dynamic programming exercises, and as a classic [recursion](/guides/what-is-recursion) example.

## Test yourself

1. **Write out row 7.** 1, 7, 21, 35, 35, 21, 7, 1. Check: they sum to \(2^7 = 128\).
2. **How many ways can you pick 3 toppings from 7?** \(\binom{7}{3} = 35\), the fourth entry of row 7.
3. **What is the coefficient of \(x^2\) in \((1 + x)^5\)?** Row 5, position 2: 10.

## Common mistakes

- **Counting rows from 1.** The top "1" is row 0, so row \(n\) starts "1, \(n\), …".
- **Counting positions from 1.** \(\binom{n}{0} = 1\) is the first entry of each row.
- **Mixing up choose and arrange.** \(\binom{n}{k}\) ignores order; if order matters, you need permutations, \(\dfrac{n!}{(n-k)!}\).

## A short history

The triangle is far older than Pascal. It appears in the work of the Indian scholar **Pingala** (in connection with poetic metres), the Persian mathematicians **al-Karaji** and **Omar Khayyam**, and the Chinese mathematician **Yang Hui** in the 13th century; in China it's still called Yang Hui's triangle. **Blaise Pascal** wrote a thorough treatise on it in 1654 while founding probability theory with Pierre de Fermat, and the Western name stuck. You can ask Pascal himself about it among our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Ask me to build Pascal's triangle up to row 8 from memory, then quiz me on three patterns I should spot."

> "Give me two probability problems that use n choose k. Let me set them up before you check."

> "Help me prove that row n sums to 2ⁿ, using hints only."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard combinatorics references (MathWorld, Britannica) and checked by computing every row, coefficient and probability.",
  faq: [
    {
      q: "What is Pascal's triangle used for?",
      a: "Finding binomial coefficients: expanding (a + b)ⁿ, counting combinations, and computing probabilities like the chance of k heads in n coin flips.",
    },
    {
      q: "How do you make Pascal's triangle?",
      a: "Start with 1 at the top. Each row begins and ends with 1, and every other number is the sum of the two numbers above it.",
    },
    {
      q: "What is the formula for Pascal's triangle?",
      a: "The entry in row n, position k is n choose k = n! / (k!(n − k)!), counting rows and positions from 0.",
    },
    {
      q: "What patterns are in Pascal's triangle?",
      a: "Rows sum to powers of 2, the rows are symmetric, and the diagonals contain the counting numbers, triangular numbers and, along shallow diagonals, the Fibonacci numbers.",
    },
    {
      q: "Who invented Pascal's triangle?",
      a: "It was known centuries earlier in India, Persia and China. Blaise Pascal studied it in depth in 1654, which is why it carries his name in the West.",
    },
    {
      q: "What is row 5 of Pascal's triangle?",
      a: "1, 5, 10, 10, 5, 1, counting the top row as row 0.",
    },
  ],
  sources: [
    {
      label: "Wolfram MathWorld: Pascal's Triangle",
      url: "https://mathworld.wolfram.com/PascalsTriangle.html",
    },
    { label: "Britannica: Pascal's triangle", url: "https://www.britannica.com/science/Pascals-triangle" },
    { label: "Britannica: Blaise Pascal", url: "https://www.britannica.com/biography/Blaise-Pascal" },
  ],
  related: ["what-is-a-prime-number", "what-is-statistics", "what-is-recursion"],
};
