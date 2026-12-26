import type { Guide } from "./types";

export const howToSolveSystemsOfEquations: Guide = {
  slug: "how-to-solve-systems-of-equations",
  kind: "explainer",
  title: "How to Solve a System of Equations: 3 Methods, Step by Step",
  seoTitle: "How to Solve a System of Equations (3 Easy Methods)",
  description:
    "How to solve a system of equations by substitution, elimination and graphing, with worked examples, common mistakes and when each method is fastest.",
  keyword: "how to solve system of equations",
  keywords: [
    "how to solve system of equations",
    "how to solve systems of equations",
    "solving systems of equations",
    "substitution method",
    "elimination method",
    "system of linear equations",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Two unknowns, two clues. Here's how to find the one pair of numbers that makes both equations true, using substitution, elimination or a graph, and how to tell which method to reach for.",
  body: String.raw`
## What is a system of equations?

A **system of equations** is two or more equations that share the same unknowns. Solving the system means finding values for the unknowns that make *every* equation true at the same time.

Here is a typical system with two unknowns:

\[ \begin{aligned} 2x + y &= 11 \\ x - y &= 1 \end{aligned} \]

On its own, \(2x + y = 11\) has infinitely many solutions: \((0, 11)\), \((5, 1)\), \((4, 3)\) and so on. The second equation narrows it down. Only one pair satisfies both, and here it is \(x = 4,\ y = 3\).

## The everyday intuition

Imagine two friends buy snacks. Two coffees and a muffin cost 11 euros. A coffee costs 1 euro more than a muffin. Each sentence alone doesn't tell you the prices. Together, they pin them down exactly. That is all a system of equations is: several clues about the same unknowns, combined until only one answer fits.

## Method 1: Substitution

Substitution works best when one equation already has a variable on its own, or nearly so.

**Example.** Solve \(2x + y = 11\) and \(x - y = 1\).

1. **Isolate one variable.** From the second equation, \(x = y + 1\).
2. **Substitute** into the other equation: \(2(y + 1) + y = 11\).
3. **Solve** the single-variable equation: \(2y + 2 + y = 11\), so \(3y = 9\) and \(y = 3\).
4. **Back-substitute:** \(x = y + 1 = 4\).
5. **Check** in both original equations: \(2(4) + 3 = 11\) ✓ and \(4 - 3 = 1\) ✓.

The solution is \((x, y) = (4, 3)\).

## Method 2: Elimination

Elimination (also called the addition method) is fastest when the coefficients line up, or can be made to line up by multiplying.

**Example.** Solve \(3x + 2y = 16\) and \(x + 2y = 8\).

1. **Line up** the equations so like terms sit in columns.
2. **Make one variable cancel.** Both have \(+2y\), so subtract the second equation from the first:

\[ (3x + 2y) - (x + 2y) = 16 - 8 \quad\Rightarrow\quad 2x = 8 \]

3. **Solve:** \(x = 4\).
4. **Back-substitute** into \(x + 2y = 8\): \(4 + 2y = 8\), so \(y = 2\).
5. **Check:** \(3(4) + 2(2) = 16\) ✓ and \(4 + 2(2) = 8\) ✓.

If the coefficients don't match, multiply one or both equations first. For \(2x + 3y = 7\) and \(5x - y = 9\), multiply the second by 3 to get \(-3y\), then add.

## Method 3: Graphing

Each linear equation in two unknowns is a straight line. The solution of the system is the point where the lines **cross**.

- Rewrite each equation as \(y = mx + b\). For our first example: \(y = 11 - 2x\) and \(y = x - 1\).
- Plot both lines. They meet at \((4, 3)\).

Graphing is great for seeing *why* the answer is what it is, but it's only exact when the crossing point lands on clean numbers. Use it to check, and use algebra to be precise.

## How many solutions can a system have?

| What the lines do | Number of solutions | What you see in the algebra |
|---|---|---|
| Cross once | Exactly one | You get one value for each variable |
| Parallel (same slope, different intercept) | None | You reach a false statement like \(0 = 5\) |
| Lie on top of each other | Infinitely many | You reach a true statement like \(0 = 0\) |

A system with no solution is called **inconsistent**. One with infinitely many solutions is **dependent**.

## Which method should you use?

- **Substitution** if a variable has a coefficient of 1 or −1.
- **Elimination** if a variable has the same or opposite coefficient in both equations, or the numbers are awkward to isolate.
- **Graphing** for a picture, or a quick estimate.
- **Matrices** for three or more unknowns. Row reduction (Gaussian elimination) is elimination done systematically. See our guide to [what a matrix is](/guides/what-is-a-matrix).

## Common mistakes

- **Forgetting to distribute** when substituting: \(2(y + 1)\) is \(2y + 2\), not \(2y + 1\).
- **Subtracting only part of an equation** during elimination. Every term, including the right-hand side, has to be subtracted.
- **Stopping after one variable.** A solution is a *pair*; you need both \(x\) and \(y\).
- **Skipping the check.** Plugging the answer back into *both* original equations takes ten seconds and catches almost every slip.

## A short history

Systems of linear equations are ancient. The Chinese text *The Nine Chapters on the Mathematical Art*, compiled roughly two thousand years ago, solves them with a method essentially identical to modern elimination, arranged in a grid of counting rods. In Europe, the systematic method is named after **Carl Friedrich Gauss**, who used it in his astronomical calculations in the early 1800s, although he didn't invent it. You can ask Gauss himself to walk you through it among our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

The quickest way to get fluent is to solve a few systems yourself and have someone check each step. Try these prompts with any AI tutor:

> "Give me a 2×2 system of equations with integer answers. Don't solve it. Wait for my attempt, then tell me where my working first goes wrong."

> "I keep making sign errors in elimination. Give me three practice systems with negative coefficients and ask me to explain each step."

> "Show me a system with no solution and one with infinitely many, and ask me to predict which is which before solving."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard algebra textbook treatments (OpenStax Algebra and Trigonometry) and checked by recomputing every worked example.",
  faq: [
    {
      q: "What is the easiest way to solve a system of equations?",
      a: "Use substitution when one variable has a coefficient of 1 or −1, and elimination when a variable has the same or opposite coefficients in both equations. Both give the exact answer.",
    },
    {
      q: "How do you know if a system has no solution?",
      a: "If solving leads to a false statement such as 0 = 5, the lines are parallel and the system has no solution.",
    },
    {
      q: "What does infinitely many solutions mean?",
      a: "Both equations describe the same line, so every point on it works. Algebraically you end up with a true statement like 0 = 0.",
    },
    {
      q: "Is elimination or substitution better?",
      a: "Neither is better in general. Elimination is usually faster when coefficients line up; substitution is faster when a variable is already easy to isolate.",
    },
    {
      q: "How do you solve a system of three equations?",
      a: "Use elimination to remove one variable from two pairs of equations, which leaves a 2×2 system, then solve that and back-substitute. Matrices and row reduction organise the same process.",
    },
    {
      q: "Can you solve a system of equations by graphing?",
      a: "Yes. Each equation is a line and the solution is where they cross. Graphing is great for intuition but is only exact when the crossing lands on clear values.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Algebra and Trigonometry",
      url: "https://openstax.org/details/books/algebra-and-trigonometry-2e",
    },
    { label: "Khan Academy: Systems of equations", url: "https://www.khanacademy.org" },
    {
      label: "Britannica: Gaussian elimination",
      url: "https://www.britannica.com/science/Gaussian-elimination",
    },
  ],
  related: ["what-is-a-matrix", "how-to-solve-quadratic-equations", "how-to-get-better-at-math"],
};
