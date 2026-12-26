import type { Guide } from "./types";

export const whatIsAPrimeNumber: Guide = {
  slug: "what-is-a-prime-number",
  kind: "explainer",
  title: "What Is a Prime Number? Definition, Examples and How to Check",
  seoTitle: "What Is a Prime Number? Definition, List and Examples",
  description:
    "A prime number has exactly two factors: 1 and itself. See the list of primes to 50, a quick way to test any number, and why 1 isn't prime.",
  keyword: "what is a prime number",
  keywords: [
    "what is a prime number",
    "prime number definition",
    "prime numbers list",
    "is 1 a prime number",
    "how to tell if a number is prime",
    "prime vs composite",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Prime numbers are the atoms of arithmetic: every whole number is built from them. Here's what makes a number prime, how to check one in a minute, and why mathematicians have been obsessed with them for 2,000 years.",
  body: String.raw`
## What is a prime number?

**A prime number is a whole number greater than 1 whose only factors are 1 and itself.** In other words, it can't be divided evenly by any other whole number.

7 is prime: the only way to make 7 by multiplying whole numbers is \(1 \times 7\). 12 is not prime, because \(12 = 3 \times 4 = 2 \times 6\). A whole number greater than 1 that isn't prime is called **composite**.

The primes below 50 are:

> 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47

That's 15 primes. Notice that 2 is the only even prime: every other even number can be divided by 2.

## The intuition: numbers you can't arrange into a rectangle

Imagine you have a pile of counters and want to lay them out in a neat rectangle with more than one row. With 12 counters you can do 3 rows of 4, or 2 rows of 6. With 7 counters you can't: the only option is a single line of 7.

That's all a prime is: **a number of things that can't be split into equal groups** (other than groups of 1 or one big group). This is why primes matter in everyday maths, from simplifying fractions to finding common denominators.

## The fundamental theorem of arithmetic

Primes are important because of one remarkable fact: **every whole number greater than 1 can be written as a product of primes in exactly one way** (ignoring the order). This is called the fundamental theorem of arithmetic.

\[ 360 = 2^3 \times 3^2 \times 5 \]

No matter how you start breaking 360 down, you always end with three 2s, two 3s and one 5. That's why mathematicians call primes the "atoms" or building blocks of the whole numbers. It's also why 1 isn't counted as prime: if it were, you could add any number of 1s to a factorisation and the "exactly one way" would break.

## How to check if a number is prime

You don't need to try every number below it. Use the **square-root rule**: if a number \(n\) has a factor other than 1 and itself, at least one such factor is no bigger than \(\sqrt{n}\). So you only need to test primes up to \(\sqrt{n}\).

**Worked example: is 97 prime?**

1. Find the square root: \(\sqrt{97} \approx 9.85\). So we only test primes up to 9: that's 2, 3, 5 and 7.
2. 97 is odd, so not divisible by 2.
3. Digits add to \(9 + 7 = 16\), not a multiple of 3, so not divisible by 3.
4. It doesn't end in 0 or 5, so not divisible by 5.
5. \(97 \div 7 = 13.86\ldots\), not a whole number.

No factor found, so **97 is prime**.

**Worked example: is 91 prime?** \(\sqrt{91} \approx 9.5\), so test 2, 3, 5, 7. It isn't divisible by 2, 3 or 5, but \(91 \div 7 = 13\). So 91 is composite: \(91 = 7 \times 13\). It's one of the most common "looks prime but isn't" numbers.

### Quick divisibility tricks

- **2:** the last digit is even.
- **3:** the digits add up to a multiple of 3.
- **5:** the last digit is 0 or 5.
- **11:** alternately add and subtract the digits; the result is a multiple of 11 (including 0).

## Common mistakes

- **Thinking 1 is prime.** It isn't: a prime needs exactly two different factors, and 1 has only one.
- **Thinking all odd numbers are prime.** 9, 15, 21, 25, 27, 33, 35, 39, 45, 49 and 51 are all odd and composite.
- **Forgetting 2.** It's prime, and it's the only even one.
- **Testing too far.** You can stop at the square root, which saves a lot of time for big numbers.

## A short history of primes

The ancient Greeks studied primes seriously. Around 300 BC, **Euclid** proved in his *Elements* that there are infinitely many primes. His argument still appears in textbooks: suppose there were a last prime, multiply all the primes together and add 1, and you get a number that none of them divides, so there must be another prime. Around the same time, Eratosthenes described his famous "sieve" for listing primes by crossing out multiples.

Later, **Leonhard Euler** connected primes to infinite series. **Carl Friedrich Gauss**, as a teenager, guessed how thinly primes are spread out among large numbers, an idea later proved as the prime number theorem. And **Srinivasa Ramanujan** found startling results about how numbers split into sums. Bernhard Riemann's question about where primes fall, the Riemann hypothesis, is still one of the most famous unsolved problems in mathematics.

Today primes protect your data: common encryption methods such as RSA rely on the fact that multiplying two huge primes is easy, but factoring the result back is extremely hard. The largest known prime, found in 2024, has more than 41 million digits.

You can ask Euclid, Euler, Gauss or Ramanujan about primes yourself with Sippa's [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me five numbers between 50 and 150 and let me decide which are prime. Don't tell me the answers until I've explained my reasoning."

> "Walk me through Euclid's proof that there are infinitely many primes, one step at a time, asking me a question before each step."

> "Factorise 1,260 into primes with me. Let me do each division and correct me if I slip."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard number-theory definitions (OpenStax Prealgebra; Euclid's Elements, Book IX) and checked for accuracy. Every worked example was verified by calculation.",
  faq: [
    {
      q: "Is 1 a prime number?",
      a: "No. A prime number has exactly two different factors, 1 and itself. The number 1 has only one factor, so it is neither prime nor composite.",
    },
    {
      q: "Is 2 a prime number?",
      a: "Yes. 2 is the smallest prime and the only even prime, because every other even number is divisible by 2.",
    },
    {
      q: "What are the prime numbers from 1 to 100?",
      a: "There are 25: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89 and 97.",
    },
    {
      q: "How do you know if a number is prime?",
      a: "Test whether it's divisible by any prime up to its square root. If none divides it evenly, it's prime. For 97, you only need to test 2, 3, 5 and 7.",
    },
    {
      q: "What is the difference between prime and composite numbers?",
      a: "A prime has exactly two factors (1 and itself). A composite number has more than two factors, so it can be written as a product of smaller whole numbers, like 12 = 3 × 4.",
    },
    {
      q: "Are there infinitely many prime numbers?",
      a: "Yes. Euclid proved it around 300 BC: for any list of primes, multiplying them together and adding 1 gives a number that none of them divides, so a new prime must exist.",
    },
  ],
  sources: [
    { label: "OpenStax Prealgebra 2e", url: "https://openstax.org/details/books/prealgebra-2e" },
    {
      label: "Prime number (Encyclopaedia Britannica)",
      url: "https://www.britannica.com/science/prime-number",
    },
    { label: "Prime Number (Wolfram MathWorld)", url: "https://mathworld.wolfram.com/PrimeNumber.html" },
  ],
  related: ["eulers-identity", "famous-mathematicians", "how-to-get-better-at-math"],
};
