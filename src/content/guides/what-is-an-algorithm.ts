import type { Guide } from "./types";

export const whatIsAnAlgorithm: Guide = {
  slug: "what-is-an-algorithm",
  kind: "explainer",
  title: "What Is an Algorithm? A Clear Explanation With Examples",
  seoTitle: "What Is an Algorithm? Simple Explanation + Examples",
  description:
    "What an algorithm is, in plain English: everyday examples, Euclid's 2,300-year-old algorithm worked step by step, and how computers use them.",
  keyword: "what is an algorithm",
  keywords: [
    "what is an algorithm",
    "algorithm definition",
    "algorithm examples",
    "what is an algorithm in computer science",
    "algorithm meaning",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Algorithms sound like Silicon Valley jargon, but you've been following them since you learned long division. Here's what they really are.",
  body: String.raw`
## What is an algorithm?

**An algorithm is a finite, step-by-step set of instructions for solving a problem or completing a task.** Given the same input, it always follows the same steps and stops with an answer.

A recipe is an algorithm for a cake. Long division is an algorithm for dividing numbers. The route your maps app suggests comes from an algorithm searching through roads. Computers are machines for running algorithms very quickly.

## Everyday examples

- **Making tea:** boil water, put a tea bag in a cup, pour, wait three minutes, remove the bag.
- **Finding a word in a dictionary:** open near the middle, decide if your word comes before or after, repeat on that half. This is *binary search*, one of the most important algorithms in computing.
- **Sorting a hand of cards:** take each new card and slide it into place among the cards you already hold. Programmers call this *insertion sort*.

What makes each of these an algorithm, rather than vague advice, is that every step is precise enough to follow without judgement.

## The formal definition

Computer scientists usually say an algorithm must be:

1. **Finite:** it ends after a limited number of steps.
2. **Definite:** each step is unambiguous.
3. **Input:** it takes zero or more inputs.
4. **Output:** it produces at least one result.
5. **Effective:** every step is simple enough to actually carry out.

These properties follow Donald Knuth's classic description in *The Art of Computer Programming*. The modern mathematical meaning of "computable" goes back to Alan Turing's 1936 *Turing machine*: anything a Turing machine can compute, an algorithm can compute.

## Worked example: Euclid's algorithm

One of the oldest algorithms still in use appears in Euclid's *Elements* (around 300 BC). It finds the **greatest common divisor** (GCD), the largest number that divides two numbers exactly.

The rule: replace the larger number with the remainder when you divide it by the smaller one. Repeat until the remainder is 0. The last non-zero divisor is the GCD.

Find the GCD of 48 and 18:

1. \(48 \div 18 = 2\) remainder \(12\). Now use 18 and 12.
2. \(18 \div 12 = 1\) remainder \(6\). Now use 12 and 6.
3. \(12 \div 6 = 2\) remainder \(0\). Stop.

The GCD is **6**. Check: \(48 = 6 \times 8\) and \(18 = 6 \times 3\), and 8 and 3 share no common factor.

In general, the algorithm rests on one fact:

\[ \gcd(a, b) = \gcd(b,\; a \bmod b) \]

It's fast, finite (the numbers shrink every step) and completely mechanical: a perfect algorithm.

## Why speed matters: binary search

Two algorithms can solve the same problem at very different speeds. Say you're looking for a name in a sorted list of 1,000,000 names.

- **Linear search** checks names one by one. That could take up to 1,000,000 checks.
- **Binary search** halves the list each time. Because \(\log_2 1{,}000{,}000 \approx 19.9\), it needs at most **20 checks**.

Computer scientists describe this difference with [Big O notation](/guides/big-o-notation): linear search is \(O(n)\), binary search is \(O(\log n)\).

## Algorithms you use every day

- **Search engines** rank billions of pages using algorithms that weigh links, relevance and freshness.
- **Maps apps** find routes with shortest-path algorithms descended from Edsger Dijkstra's 1956 method.
- **Streaming and shopping sites** recommend items using algorithms combined with machine-learned models.
- **Encryption** keeps your messages and payments private using number-theory algorithms such as RSA.
- **Compression** makes photos and music files smaller (JPEG, MP3) using clever mathematical transforms.

## Practice problems

Try these before reading the answers.

1. Use Euclid's algorithm to find the greatest common divisor of 84 and 36.
2. You have a sorted list of 1,000 names. What is the maximum number of guesses binary search needs to find one?
3. Write the steps, in plain language, of an algorithm that finds the largest number in a list.
4. A sorted list grows from 1,000 items to 1,000,000. How many extra steps does binary search need in the worst case?

**Answers**

1. 84 = 2 × 36 + 12, then 36 = 3 × 12 + 0, so the GCD is 12.
2. At most 10 guesses, because \(2^{10} = 1024 \ge 1000\).
3. Start with the first number as the largest so far. Look at each remaining number; if it is bigger than the largest so far, replace it. When the list ends, the largest so far is the answer.
4. About 10 more: \(2^{20} \approx 1{,}000{,}000\), so 20 steps instead of 10. A thousand times more data costs only ten more steps, which is why [Big O notation](/guides/big-o-notation) matters.

## Algorithms versus programs

People often use the two words interchangeably, but they are different. An algorithm is the idea: a precise, finite sequence of steps that solves a problem. A program is that idea written in a particular language for a particular machine. Euclid's algorithm is over 2,000 years old; it has been written as a program in Python, C, JavaScript and countless other languages, and it is the same algorithm every time. Learning to think in algorithms first makes picking up any programming language much easier.

## Common mistakes

- **"An algorithm is a computer program."** A program is one *implementation* of an algorithm in a particular language. The algorithm is the idea, and you can carry it out with pencil and paper.
- **"Algorithms are always complicated."** Many famous ones fit on an index card.
- **"An algorithm means AI."** Social-media "algorithms" are usually ranking systems built from many algorithms plus machine-learned models. Most algorithms involve no learning at all.
- **Forgetting the stopping condition.** A procedure that might run forever isn't an algorithm in the strict sense. That's why loops and [recursion](/guides/what-is-recursion) always need a way to end.

## A short history

The word *algorithm* comes from the name of **Muhammad ibn Musa al-Khwarizmi**, a 9th-century Persian mathematician in Baghdad. Latin translations of his book on Hindu–Arabic numerals spread his methods for calculation through Europe.

In 1843 **Ada Lovelace** published notes on Charles Babbage's proposed Analytical Engine. They included a step-by-step method for computing Bernoulli numbers, often called the first published computer program. In the 1930s **Alan Turing** and Alonzo Church gave "algorithm" a precise mathematical meaning.

You can ask AI portrayals of Lovelace, Babbage and Turing about their ideas among Sippa's [Computer Science tutors](/app/explore?tag=Computer%20Science).

## Practise it with an AI tutor

> "Give me a sorted list of 16 numbers and a target. Walk me through binary search, but make me choose each next step myself."
>
> "Explain the difference between an algorithm and a program using a recipe analogy, then quiz me with three examples."
>
> "Let me trace Euclid's algorithm on 252 and 105. Check each step I write and point out any mistakes."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard computer-science definitions (Knuth's characterisation of algorithms, Euclid's Elements) and checked against encyclopaedic references. Worked numbers were verified by calculation.",
  faq: [
    {
      q: "What is an algorithm in simple words?",
      a: "A precise list of steps that solves a problem and always finishes. Recipes, long division and the directions a maps app gives you are all algorithms.",
    },
    {
      q: "What is an example of an algorithm?",
      a: "Euclid's algorithm for the greatest common divisor: keep replacing the larger number with the remainder of dividing it by the smaller, until the remainder is zero.",
    },
    {
      q: "What is the difference between an algorithm and a program?",
      a: "An algorithm is the method; a program is that method written in a specific programming language so a computer can run it.",
    },
    {
      q: "Where does the word algorithm come from?",
      a: "From al-Khwarizmi, a 9th-century Persian mathematician whose name was Latinised as Algoritmi.",
    },
    {
      q: "What are the five properties of an algorithm?",
      a: "Finiteness, definiteness, input, output and effectiveness, following Donald Knuth's classic description.",
    },
    {
      q: "Are social media algorithms real algorithms?",
      a: "They are systems built from many algorithms and machine-learning models that rank content. The word is used loosely there.",
    },
  ],
  sources: [
    { label: "Algorithm (Britannica)", url: "https://www.britannica.com/science/algorithm" },
    {
      label: "Euclidean algorithm (Wolfram MathWorld)",
      url: "https://mathworld.wolfram.com/EuclideanAlgorithm.html",
    },
    { label: "Al-Khwarizmi (Britannica)", url: "https://www.britannica.com/biography/al-Khwarizmi" },
  ],
  related: ["big-o-notation", "what-is-recursion", "how-to-learn-programming"],
};
