import type { Guide } from "./types";

export const booleanAlgebra: Guide = {
  slug: "boolean-algebra",
  kind: "explainer",
  title: "Boolean Algebra Explained: AND, OR, NOT and the Laws That Run Computers",
  seoTitle: "Boolean Algebra Explained: Laws, Truth Tables, Examples",
  description:
    "Boolean algebra explained: AND, OR and NOT, truth tables, De Morgan's laws, simplifying expressions step by step, and how logic gates use it.",
  keyword: "boolean algebra",
  keywords: [
    "boolean algebra",
    "boolean algebra laws",
    "boolean logic",
    "de morgan's laws",
    "truth tables",
    "simplify boolean expressions",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "An algebra with only two numbers sounds like a toy. It turned out to be the mathematics inside every chip, search engine and if-statement ever written.",
  body: String.raw`
## What is Boolean algebra?

**Boolean algebra is the algebra of true and false: variables can only take the values 1 (true) or 0 (false), and they're combined with the operations AND, OR and NOT.** It is the mathematical basis of digital circuits and of logic in programming.

Ordinary algebra asks "what number is \(x\)?". Boolean algebra asks "is this statement true or false?", and gives rules for combining and simplifying such statements.

## The intuition: everyday logic

You already use Boolean logic. "I'll go running if it's dry AND I have time" is true only when both conditions hold. "I'll take the bus if it's raining OR I'm late" is true when at least one holds. "NOT raining" flips true to false and back.

Search engines, spreadsheet filters and the if-statements in code all work this way.

## The three basic operations

Write \(A\) and \(B\) for Boolean variables.

- **AND** (written \(A \cdot B\) or \(A \land B\)): true only if both are true.
- **OR** (written \(A + B\) or \(A \lor B\)): true if at least one is true.
- **NOT** (written \(\overline{A}\), \(A'\) or \(\lnot A\)): the opposite value.

A **truth table** lists every combination of inputs:

| A | B | A AND B | A OR B | NOT A |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

Note that in Boolean algebra \(1 + 1 = 1\): "true OR true" is simply true.

## The main laws

These identities hold for any values of \(A\), \(B\) and \(C\):

- **Identity:** \(A + 0 = A\), \(A \cdot 1 = A\)
- **Null (domination):** \(A + 1 = 1\), \(A \cdot 0 = 0\)
- **Idempotent:** \(A + A = A\), \(A \cdot A = A\)
- **Complement:** \(A + \overline{A} = 1\), \(A \cdot \overline{A} = 0\)
- **Double negation:** \(\overline{\overline{A}} = A\)
- **Commutative and associative:** order and grouping don't matter for AND or OR.
- **Distributive:** \(A(B + C) = AB + AC\), and also, unlike ordinary algebra, \(A + BC = (A + B)(A + C)\)
- **Absorption:** \(A + AB = A\), \(A(A + B) = A\)

### De Morgan's laws

The two most useful laws tell you how to negate a combination:

\[ \overline{A \cdot B} = \overline{A} + \overline{B} \qquad \overline{A + B} = \overline{A} \cdot \overline{B} \]

In words: "not (A and B)" is "not A or not B". "It's not true that I'm tired and hungry" means I'm either not tired or not hungry.

## Worked example: simplifying an expression

Simplify \(F = AB + A\overline{B} + \overline{A}B\).

1. Group the first two terms and factor out \(A\): \(AB + A\overline{B} = A(B + \overline{B})\).
2. By the complement law, \(B + \overline{B} = 1\), so those terms become \(A \cdot 1 = A\).
3. Now \(F = A + \overline{A}B\).
4. Use the distributive law in its second form: \(A + \overline{A}B = (A + \overline{A})(A + B) = 1 \cdot (A + B)\).
5. So \(F = A + B\).

Check with a truth table: \(F\) is 0 only when \(A = 0\) and \(B = 0\), exactly like \(A + B\). Three gates of logic became one OR gate, which is exactly why engineers simplify.

## From algebra to logic gates

Each operation has an electronic version called a **logic gate**: AND, OR and NOT gates, plus combinations like NAND (NOT AND), NOR and XOR (exclusive or: true when exactly one input is true).

Chain enough gates together and you can add numbers. A half adder uses an XOR gate for the sum bit and an AND gate for the carry: for \(1 + 1\), the sum bit is 0 and the carry is 1, giving binary 10. Learn how bits work in [binary code explained](/guides/binary-explained), and how gates become a processor in [how computers work](/guides/how-do-computers-work).

NAND on its own is "universal": any Boolean function can be built from NAND gates alone.

## Common mistakes

- **Treating + as ordinary addition.** In Boolean algebra \(1 + 1 = 1\).
- **Getting De Morgan backwards.** When you push a NOT through brackets, AND becomes OR and OR becomes AND.
- **Confusing OR with XOR.** Everyday "or" is often exclusive ("tea or coffee?"), but Boolean OR is true when both are true.
- **Skipping the truth-table check.** After simplifying, compare truth tables. It catches most errors.

## A short history

The English mathematician **George Boole** introduced this algebra in *The Mathematical Analysis of Logic* (1847) and developed it in *The Laws of Thought* (1854), treating logic as calculation. The American logician **Charles Sanders Peirce** suggested in the 1880s that logic could be carried out by electrical switching circuits. In 1937 Claude Shannon's master's thesis showed how Boolean algebra could design relay circuits, laying the groundwork for digital electronics.

You can talk logic with AI portrayals of Boole and Peirce among Sippa's [Computer Science tutors](/app/explore?tag=Computer%20Science) and [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me five Boolean expressions to simplify, one at a time. Tell me which law I should try if I get stuck, but don't solve it for me."
>
> "Quiz me on De Morgan's laws using everyday sentences I have to negate correctly."
>
> "Help me build a truth table for A XOR B, then show me how to write XOR using only AND, OR and NOT."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard discrete-mathematics and digital-logic definitions; the worked simplification was checked against a full truth table in Python.",
  faq: [
    {
      q: "What is Boolean algebra used for?",
      a: "Designing digital circuits, writing conditions in code, database and search queries, and simplifying logical statements.",
    },
    {
      q: "Why is 1 + 1 = 1 in Boolean algebra?",
      a: "Because + means OR. 'True OR true' is true, which is written 1.",
    },
    {
      q: "What are De Morgan's laws?",
      a: "NOT (A AND B) = (NOT A) OR (NOT B), and NOT (A OR B) = (NOT A) AND (NOT B).",
    },
    {
      q: "How do you simplify a Boolean expression?",
      a: "Apply laws like complement, absorption and distribution to remove redundant terms, then check that the truth table hasn't changed.",
    },
    {
      q: "Who invented Boolean algebra?",
      a: "George Boole, in books published in 1847 and 1854. Claude Shannon applied it to electrical circuits in 1937.",
    },
    {
      q: "What is the difference between OR and XOR?",
      a: "OR is true when at least one input is true; XOR is true only when exactly one input is true.",
    },
  ],
  sources: [
    { label: "Boolean algebra (Britannica)", url: "https://www.britannica.com/topic/Boolean-algebra" },
    {
      label: "Boolean Algebra (Wolfram MathWorld)",
      url: "https://mathworld.wolfram.com/BooleanAlgebra.html",
    },
    { label: "De Morgan's laws (Wikipedia)", url: "https://en.wikipedia.org/wiki/De_Morgan%27s_laws" },
  ],
  related: ["binary-explained", "how-do-computers-work", "what-is-an-algorithm"],
};
