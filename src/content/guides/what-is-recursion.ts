import type { Guide } from "./types";

export const whatIsRecursion: Guide = {
  slug: "what-is-recursion",
  kind: "explainer",
  title: "What Is Recursion? A Beginner-Friendly Explanation With Code",
  seoTitle: "What Is Recursion? Explained Simply With Examples",
  description:
    "Recursion explained for beginners: base cases, the call stack, factorial and Fibonacci in Python, and the mistakes that cause infinite loops.",
  keyword: "what is recursion",
  keywords: [
    "what is recursion",
    "recursion explained",
    "recursion in programming",
    "recursive function",
    "base case recursion",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Recursion is the idea that makes beginners' heads spin and experts smile. Once it clicks, you'll see it everywhere, from file folders to fractals.",
  body: String.raw`
## What is recursion?

**Recursion is when a function solves a problem by calling itself on a smaller version of the same problem, until it reaches a case simple enough to answer directly.** That simple case is called the *base case*.

Every recursive solution has two parts:

1. **Base case:** the smallest input, answered without recursion.
2. **Recursive case:** break the problem into a smaller piece and call the same function on it.

Without a base case the function would call itself forever.

## An everyday example

Imagine you're in a queue for a cinema and want to know your position, but you can only talk to the person in front of you. You ask them, "What's your position?" They don't know either, so they ask the person in front of them, and so on. The person at the very front knows they're number 1: that's the base case. The answer passes back down the line, each person adding one, until it reaches you.

That is recursion: the same question passed along, a stopping point, and answers combined on the way back.

## A first example: factorial

The factorial of a whole number \(n\), written \(n!\), is the product of all positive whole numbers up to \(n\):

\[ n! = n \times (n-1) \times \dots \times 2 \times 1, \qquad 0! = 1 \]

It has a natural recursive definition: \(n! = n \times (n-1)!\). In Python:

    def factorial(n):
        if n == 0:          # base case
            return 1
        return n * factorial(n - 1)   # recursive case

## Worked example: tracing factorial(5)

Each call waits for the one below it:

1. factorial(5) = 5 × factorial(4)
2. factorial(4) = 4 × factorial(3)
3. factorial(3) = 3 × factorial(2)
4. factorial(2) = 2 × factorial(1)
5. factorial(1) = 1 × factorial(0)
6. factorial(0) = **1** (the base case, so the calls stop)

Now the results flow back up: \(1 \times 1 = 1\), then \(2 \times 1 = 2\), \(3 \times 2 = 6\), \(4 \times 6 = 24\), and finally \(5 \times 24 = 120\). So \(5! = 120\).

Behind the scenes, the computer keeps each waiting call on the **call stack**, a pile of unfinished function calls. The pile grows on the way down and shrinks as answers return.

## Fibonacci: elegant but slow

The Fibonacci sequence starts 0, 1, 1, 2, 3, 5, 8, 13, 21, 34. Each number is the sum of the two before it:

\[ F(n) = F(n-1) + F(n-2), \qquad F(0) = 0,\; F(1) = 1 \]

    def fib(n):
        if n < 2:           # two base cases: fib(0)=0, fib(1)=1
            return n
        return fib(n - 1) + fib(n - 2)

It's beautifully short, but it recalculates the same values again and again. fib(5) computes fib(3) twice and fib(2) three times, and the waste grows exponentially. The fix is to *memoise*: store answers you've already computed. That lesson leads into [Big O notation](/guides/big-o-notation) and the study of algorithm efficiency.

## Where recursion shines

- **Trees and nested structures:** folders inside folders, HTML elements inside elements, family trees.
- **Divide and conquer:** merge sort and quicksort split a list, sort the halves recursively and combine them.
- **Maths:** many definitions are recursive by nature, such as factorials, Fibonacci numbers and fractals.
- **Searching:** exploring a maze or a game of chess by trying a move, then recursively exploring what follows.

## Recursion vs iteration

Any recursive function can be rewritten as a loop, and vice versa. Here's factorial with a loop:

    def factorial(n):
        result = 1
        for k in range(2, n + 1):
            result *= k
        return result

The loop version uses constant memory and can't hit the recursion limit. The recursive version mirrors the mathematical definition more closely. Choose whichever makes the code easier to understand, and switch to a loop when inputs can get very deep.

## Common mistakes

- **No base case, or one that's never reached.** factorial(-1) with the code above never hits n == 0. Validate inputs.
- **Not making the problem smaller.** If the recursive call doesn't move towards the base case, it runs until it crashes.
- **Stack overflow.** Each call uses memory on the call stack. Python stops at a default limit of 1,000 nested calls and raises a RecursionError. Very deep problems are often better solved with a loop.
- **Thinking recursion is always better.** A loop is often simpler and faster. Use recursion when the problem itself is recursive.

## A short history

Mathematicians defined functions recursively long before computers. In the 1930s, work by Kurt Gödel, Alonzo Church and **Alan Turing** on "recursive functions" helped define what can be computed at all. John McCarthy's LISP (1958) made recursion central to programming.

You can talk through these ideas with an AI portrayal of Turing, or of Ada Lovelace, who described loops in her 1843 notes. Find them among Sippa's [Computer Science tutors](/app/explore?tag=Computer%20Science). New to coding? Start with [how to learn programming](/guides/how-to-learn-programming).

## Practise it with an AI tutor

> "Give me a recursive function to trace by hand. Don't tell me the output: let me write each call on the stack, then check my work."
>
> "I don't understand base cases. Explain them with a real-world analogy, then give me three small problems where I have to find the base case myself."
>
> "Help me write a recursive function to sum the digits of a number. Give hints only, not the full solution."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard introductory computer-science material and checked by running the code examples in Python (including the default recursion limit of 1,000).",
  faq: [
    {
      q: "What is recursion in simple terms?",
      a: "A function that solves a problem by calling itself on a smaller version of it, until it reaches a simple case it can answer directly.",
    },
    {
      q: "What is a base case?",
      a: "The input small enough to answer without another recursive call. It's what stops the recursion.",
    },
    {
      q: "Is recursion better than a loop?",
      a: "Not in general. Recursion is clearer for naturally recursive problems like trees; loops are usually faster and avoid stack overflow for simple repetition.",
    },
    {
      q: "What causes a stack overflow in recursion?",
      a: "Too many nested calls, usually because the base case is missing or never reached, or because the input is very large.",
    },
    {
      q: "What is a real-life example of recursion?",
      a: "Finding your position in a queue by asking the person in front, who asks the person in front of them, until the first person answers 1.",
    },
    {
      q: "Why is recursive Fibonacci slow?",
      a: "It recomputes the same values many times. Storing results (memoisation) or using a loop makes it fast.",
    },
  ],
  sources: [
    { label: "Recursion (Wolfram MathWorld)", url: "https://mathworld.wolfram.com/Recursion.html" },
    {
      label: "Python documentation: sys.getrecursionlimit",
      url: "https://docs.python.org/3/library/sys.html#sys.getrecursionlimit",
    },
    {
      label: "Recursive algorithms (Khan Academy)",
      url: "https://www.khanacademy.org/computing/computer-science/algorithms/recursive-algorithms/a/recursion",
    },
  ],
  related: ["what-is-an-algorithm", "big-o-notation", "how-to-learn-programming"],
};
