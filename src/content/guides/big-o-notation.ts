import type { Guide } from "./types";

export const bigONotation: Guide = {
  slug: "big-o-notation",
  kind: "explainer",
  title: "What Is Big O Notation? Explained Simply, With Examples",
  seoTitle: "What Is Big O Notation? Simple Guide With Examples",
  description:
    "Big O notation explained for beginners: what O(1), O(log n), O(n), O(n log n) and O(n²) mean, how to work it out, and common mistakes.",
  keyword: "what is big o notation",
  keywords: [
    "what is big o notation",
    "big o notation explained",
    "big o notation",
    "time complexity",
    "o(n) meaning",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: 'Big O is how programmers say "this will still be fast when the data gets huge", or warn that it won\'t. You can learn to read it in twenty minutes.',
  body: String.raw`
## What is Big O notation?

**Big O notation describes how an algorithm's running time (or memory use) grows as the size of its input grows.** It ignores exact seconds and focuses on the *shape* of the growth: does the work double when the input doubles, barely change, or explode?

We write it as \(O(f(n))\), where \(n\) is the input size. \(O(n)\) means the work grows roughly in proportion to \(n\). \(O(n^2)\) means doubling the input roughly quadruples the work.

## An everyday example

You have a stack of \(n\) exam papers.

- **Taking the top paper:** one step, however big the pile. That's \(O(1)\), *constant time*.
- **Finding one student's paper by checking each in turn:** in the worst case you look at all \(n\). That's \(O(n)\), *linear time*.
- **Checking whether any two students handed in identical answers** by comparing every paper with every other: about \(n^2/2\) comparisons. That's \(O(n^2)\), *quadratic time*.

With 10 papers, none of this matters. With 10 million, it's the difference between instant and impossible.

## The common complexity classes

From fastest-growing-slowest to fastest-growing-fastest:

| Big O | Name | Example |
|---|---|---|
| \(O(1)\) | Constant | Reading an item from an array by its index |
| \(O(\log n)\) | Logarithmic | Binary search in a sorted list |
| \(O(n)\) | Linear | Scanning a list once |
| \(O(n \log n)\) | Linearithmic | Merge sort, typical efficient sorting |
| \(O(n^2)\) | Quadratic | Comparing every pair; bubble sort |
| \(O(2^n)\) | Exponential | Trying every subset; naive recursive Fibonacci |

## The formal definition

Formally, \(f(n) = O(g(n))\) means \(g\) is an upper bound on \(f\) for large inputs, up to a constant factor. There exist constants \(c > 0\) and \(n_0\) such that

\[ 0 \le f(n) \le c \cdot g(n) \quad \text{for all } n \ge n_0. \]

This explains the two rules everyone uses:

1. **Drop constants:** \(3n\) and \(n\) are both \(O(n)\).
2. **Keep only the dominant term:** \(n^2 + 100n + 7\) is \(O(n^2)\), because for large \(n\) the \(n^2\) term swamps the rest.

## Worked example: how big is the difference?

Take an input of \(n = 1{,}000\) items and count roughly how many basic steps each class needs:

- \(O(\log n)\): \(\log_2 1000 \approx 10\) steps
- \(O(n)\): \(1{,}000\) steps
- \(O(n \log n)\): \(1000 \times \log_2 1000 \approx 9{,}966\) steps
- \(O(n^2)\): \(1{,}000{,}000\) steps

Now work out the complexity of this code:

    for a in items:
        for b in items:
            compare(a, b)

The outer loop runs \(n\) times, and for each pass the inner loop runs \(n\) times. That's \(n \times n = n^2\) comparisons, so **\(O(n^2)\)**. Adding a separate single loop afterwards (\(+\,n\)) doesn't change the answer, because \(n^2\) dominates.

## How to work out Big O quickly

A practical checklist for reading code:

1. **Single statements** (assignments, arithmetic, reading an array index) are \(O(1)\).
2. **A loop over the input** is \(O(n)\) times the cost of its body.
3. **Nested loops over the input** multiply: two levels give \(O(n^2)\), three give \(O(n^3)\).
4. **Halving the problem each step** (binary search, balanced trees) gives \(O(\log n)\).
5. **Splitting in half and combining linearly** (merge sort) gives \(O(n \log n)\).
6. **Sequential blocks add**, and then you keep the biggest term.

## Big O, Big Omega and Big Theta

- **Big O (\(O\))**: an *upper* bound. "It grows no faster than this."
- **Big Omega (\(\Omega\))**: a *lower* bound. "It grows at least this fast."
- **Big Theta (\(\Theta\))**: a *tight* bound. Both at once.

In everyday programming talk, people say "Big O" when they usually mean the tight worst-case bound.

## Common mistakes

- **Confusing Big O with actual speed.** An \(O(n)\) algorithm with a huge constant can be slower than an \(O(n^2)\) one on small inputs. Big O is about growth.
- **Forgetting which case you mean.** Quicksort is \(O(n \log n)\) on average but \(O(n^2)\) in the worst case. Say which one you mean.
- **Adding instead of multiplying for nested loops.** Nested loops multiply (\(n \times n\)); loops one after another add (\(n + n = O(n)\)).
- **Ignoring memory.** Big O applies to space too. A faster algorithm may use far more memory.

## A short history

The notation comes from mathematics, not computing. German mathematician **Paul Bachmann** introduced the "O" symbol in 1894, and **Edmund Landau** popularised it, which is why these are sometimes called *Landau symbols*. In 1976 **Donald Knuth** argued for using \(O\), \(\Omega\) and \(\Theta\) carefully in computer science, and his usage became standard.

The question behind it, which problems can be solved efficiently, traces back to **Alan Turing**'s work on what can be computed at all. You can explore it with AI portrayals of Turing and Ada Lovelace among Sippa's [Computer Science tutors](/app/explore?tag=Computer%20Science). See also [what is an algorithm](/guides/what-is-an-algorithm) and [recursion](/guides/what-is-recursion).

## Practise it with an AI tutor

> "Show me five short code snippets one at a time. For each, I'll guess the Big O; tell me if I'm right and why."
>
> "Explain why binary search is O(log n) using a phone-book analogy, then ask me a question to check I understood."
>
> "I keep mixing up O(n log n) and O(n²). Give me a table of input sizes and ask me to estimate the steps for each."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard algorithms textbooks and definitions (Bachmann–Landau notation; Knuth's 1976 usage). The step counts in the worked example were verified by calculation.",
  faq: [
    {
      q: "What is Big O notation in simple terms?",
      a: "A way to describe how the work an algorithm does grows as its input grows, ignoring constant factors and small inputs.",
    },
    {
      q: "What does O(n) mean?",
      a: "Linear time: the work grows in proportion to the input size. Double the input, roughly double the work.",
    },
    {
      q: "What does O(1) mean?",
      a: "Constant time: the work stays the same however large the input is, like reading an array element by index.",
    },
    {
      q: "What is the fastest Big O?",
      a: "O(1) is the best possible growth. In practice, O(log n) is also extremely fast, even for huge inputs.",
    },
    {
      q: "Why do we drop constants in Big O?",
      a: "Because Big O describes growth for large inputs; a constant factor doesn't change whether work grows linearly, quadratically or exponentially.",
    },
    {
      q: "What is the difference between Big O and Big Theta?",
      a: "Big O is an upper bound; Big Theta is a tight bound (both upper and lower). Programmers often say Big O when they mean Big Theta.",
    },
  ],
  sources: [
    {
      label: "Big-O notation (Khan Academy)",
      url: "https://www.khanacademy.org/computing/computer-science/algorithms/asymptotic-notation/a/big-o-notation",
    },
    { label: "Big-O Notation (Wolfram MathWorld)", url: "https://mathworld.wolfram.com/Big-ONotation.html" },
    { label: "Big O notation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Big_O_notation" },
  ],
  related: ["what-is-an-algorithm", "what-is-recursion", "how-to-learn-programming"],
};
