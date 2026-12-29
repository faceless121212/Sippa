import type { Guide } from "./types";

export const howToEvaluateAnExpression: Guide = {
  slug: "how-to-evaluate-an-expression",
  kind: "howto",
  title: "How to Evaluate an Expression: Substitution and Order of Operations",
  seoTitle: "How to Evaluate an Expression in Math (Step by Step)",
  description:
    "How to evaluate an algebraic expression: substitute the values, use brackets around negatives, then follow the order of operations. Worked examples included.",
  keyword: "how to evaluate an expression in math",
  keywords: [
    "how to evaluate an expression in math",
    "evaluate the expression",
    "how to evaluate algebraic expressions",
    "evaluating expressions with exponents",
    "evaluate expressions with negative numbers",
    "substitution in algebra",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "To evaluate an expression means to find its value once you know what the letters stand for. It's a two-step job: substitute, then calculate in the right order. Almost every mistake happens with negative numbers and exponents, so this guide spends extra time there.",
  body: String.raw`
## What does "evaluate an expression" mean?

An **expression** is a combination of numbers, variables (letters) and operations, with no equals sign: \(3x + 5\), \(2a^2 - 3b\), \(\tfrac{x + y}{x - y}\). An equation has an equals sign and asks you to *solve* for the unknown; an expression just sits there until you're told what the letters are.

**To evaluate an expression, you replace each variable with its given value and work out the single number that results.** "Evaluate \(3x + 5\) when \(x = 4\)" means: what number is \(3 \times 4 + 5\)? The answer is 17.

## How to evaluate an expression in three steps

1. **Substitute.** Rewrite the expression with each variable replaced by its value. **Put every substituted value in brackets**, especially negatives and fractions.
2. **Simplify using the order of operations.** Brackets first, then exponents, then multiplication and division from left to right, then addition and subtraction from left to right.
3. **Check** that the answer is sensible. If you can, estimate first.

The order of operations is often remembered as **PEMDAS** (Parentheses, Exponents, Multiplication/Division, Addition/Subtraction) or **BIDMAS/BODMAS** in the UK. Multiplication and division share a level, and so do addition and subtraction: within a level, go left to right.

## Worked examples

**Evaluate \(3x + 5\) when \(x = 4\).**

\[ 3(4) + 5 = 12 + 5 = 17 \]

**Evaluate \(4(2n - 1) + n^2\) when \(n = 3\).**

\[ 4(2(3) - 1) + (3)^2 = 4(6 - 1) + 9 = 4(5) + 9 = 20 + 9 = 29 \]

Brackets first (\(6 - 1 = 5\)), then the exponent (\(3^2 = 9\)), then the multiplication, then the addition.

**Evaluate \(\dfrac{x + y}{x - y}\) when \(x = 7\) and \(y = 3\).**

A fraction bar acts like brackets around the top and around the bottom, so work each out first:

\[ \frac{7 + 3}{7 - 3} = \frac{10}{4} = 2.5 \]

**Evaluate \(8 + 2 \cdot 3^2\).** (No variables, but the same rules.)

\[ 8 + 2 \cdot 9 = 8 + 18 = 26 \]

Not \(10 \cdot 9 = 90\): the exponent and the multiplication come before the addition.

## Negative numbers: always use brackets

This is where most marks are lost.

**Evaluate \(2a^2 - 3b\) when \(a = -3\) and \(b = 2\).**

\[ 2(-3)^2 - 3(2) = 2(9) - 6 = 18 - 6 = 12 \]

Because \((-3)^2 = (-3)(-3) = 9\), the square of a negative is positive. If you'd written \(2 \cdot -3^2\) without brackets, it would read as \(2 \cdot -(3^2) = -18\), and the answer would come out wrong.

**The \(-x^2\) trap.** Compare these when \(x = 5\):

\[ -x^2 = -(5)^2 = -25 \qquad (-x)^2 = (-5)^2 = 25 \]

In \(-x^2\), the exponent applies only to \(x\), and the minus sign is applied afterwards. When \(x = -5\), \(-x^2\) is \(-(-5)^2 = -25\) as well. Calculators follow the same rule, which is why typing \(-5^2\) gives \(-25\).

**Evaluate \(3x^2 y - x y^2\) when \(x = 2\) and \(y = -1\).**

\[ 3(2)^2(-1) - (2)(-1)^2 = 3(4)(-1) - (2)(1) = -12 - 2 = -14 \]

## Fractions and decimals

**Evaluate \(\tfrac{2}{3}x + \tfrac{1}{2}\) when \(x = \tfrac{3}{4}\).**

\[ \frac{2}{3}\left(\frac{3}{4}\right) + \frac{1}{2} = \frac{6}{12} + \frac{1}{2} = \frac{1}{2} + \frac{1}{2} = 1 \]

Simplify as you go: \(\tfrac{6}{12} = \tfrac{1}{2}\).

**Evaluate \(0.5x - 1.2\) when \(x = 4.6\).**

\[ 0.5(4.6) - 1.2 = 2.3 - 1.2 = 1.1 \]

## Evaluating formulas

Formulas are expressions with real-world meaning, and evaluating them is the same skill.

**Area of a triangle**, \(A = \tfrac{1}{2}bh\), with \(b = 10\) and \(h = 6\):

\[ A = \frac{1}{2}(10)(6) = 30 \]

**Fahrenheit to Celsius**, \(C = \tfrac{5}{9}(F - 32)\), at body temperature \(F = 98.6\):

\[ C = \frac{5}{9}(98.6 - 32) = \frac{5}{9}(66.6) = 37 \]

**Distance fallen**, \(d = \tfrac{1}{2}gt^2\), with \(g = 9.8\) m/s² and \(t = 3\) s:

\[ d = \frac{1}{2}(9.8)(3)^2 = 4.9 \times 9 = 44.1 \text{ m} \]

Square the time *before* multiplying. That's the order of operations doing physics. For more formulas like this, see our [physics formulas](/guides/physics-formulas) guide.

## Absolute value and roots

Absolute value bars and square roots group things just like brackets: work out what's inside first.

**Evaluate \(|a - b| + \sqrt{c}\) when \(a = 3\), \(b = 8\), \(c = 16\).**

\[ |3 - 8| + \sqrt{16} = |-5| + 4 = 5 + 4 = 9 \]

## Common mistakes

- **Leaving out brackets when substituting negatives.** Write \((-3)^2\), never \(-3^2\).
- **Working left to right regardless of operations.** \(8 + 2 \cdot 3^2\) is 26, not 90.
- **Treating \(2x\) as "2 followed by x".** If \(x = 4\), \(2x\) is \(2 \times 4 = 8\), not 24.
- **Doing all multiplication before all division.** They're the same level; go left to right. \(12 \div 3 \times 2 = 4 \times 2 = 8\), not \(12 \div 6 = 2\).
- **Squaring before substituting a negative sign that's part of the value.** Substitute the whole value, sign and all, in brackets.

## A short history of letters in algebra

Using letters for numbers is surprisingly recent. In 1591 **François Viète** used vowels for unknowns and consonants for knowns. In 1637 **René Descartes** settled on the convention still used today: \(x, y, z\) for unknowns and \(a, b, c\) for known values, along with the raised exponents we write as \(x^2\). A century later **Leonhard Euler** introduced the \(f(x)\) notation for functions. You can ask [René Descartes](/app/c/rene-descartes) why he chose \(x\), or practise with any of our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me ten expressions to evaluate, half of them with negative values and exponents. Let me write the substitution with brackets before I calculate."

> "Explain the difference between \(-x^2\) and \((-x)^2\), then test me until I get it right three times in a row."

> "Give me physics formulas to evaluate with real numbers, and check my order of operations."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard algebra conventions (OpenStax Elementary Algebra) and checked for accuracy. Every worked example was verified by calculation.",
  faq: [
    {
      q: "How do you evaluate an expression?",
      a: "Replace each variable with its value (in brackets), then simplify using the order of operations: brackets, exponents, multiplication and division left to right, then addition and subtraction left to right.",
    },
    {
      q: "What is the difference between evaluating and solving?",
      a: "You evaluate an expression when you know the variables' values and want the result. You solve an equation when you know the result and want to find the variable.",
    },
    {
      q: "How do you evaluate expressions with negative numbers?",
      a: "Always put the negative number in brackets when you substitute it. For example, when a = −3, a² becomes (−3)² = 9, not −9.",
    },
    {
      q: "Is −x² the same as (−x)²?",
      a: "No. In −x² the exponent applies first, then the minus sign: if x = 5, −x² = −25. In (−x)², the negative is squared: (−5)² = 25.",
    },
    {
      q: "What order do you evaluate an expression in?",
      a: "PEMDAS (or BIDMAS): parentheses, exponents, multiplication and division from left to right, then addition and subtraction from left to right.",
    },
    {
      q: "How do you evaluate an expression with fractions?",
      a: "Substitute the fraction in brackets, multiply fractions straight across, and find a common denominator to add. For x = 3/4, (2/3)x + 1/2 = 1/2 + 1/2 = 1.",
    },
  ],
  sources: [
    {
      label: "OpenStax Elementary Algebra 2e",
      url: "https://openstax.org/details/books/elementary-algebra-2e",
    },
    { label: "Order of operations (Wikipedia)", url: "https://en.wikipedia.org/wiki/Order_of_operations" },
  ],
  related: ["how-to-solve-quadratic-equations", "scientific-notation", "physics-formulas"],
};
