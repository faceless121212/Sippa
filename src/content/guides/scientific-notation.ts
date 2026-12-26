import type { Guide } from "./types";

export const scientificNotation: Guide = {
  slug: "scientific-notation",
  kind: "explainer",
  title: "Scientific Notation: How to Write, Multiply and Divide Big and Small Numbers",
  seoTitle: "Scientific Notation Explained (With Examples)",
  description:
    "What scientific notation is, how to convert numbers to and from it, and how to multiply, divide, add and subtract with it, with worked examples.",
  keyword: "scientific notation",
  keywords: [
    "scientific notation",
    "what is scientific notation",
    "how to write scientific notation",
    "scientific notation examples",
    "multiplying scientific notation",
    "standard form numbers",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Scientists deal with numbers like 602,214,076,000,000,000,000,000 and 0.000000000000000000000000000000911. Scientific notation turns both into something you can read, compare and calculate with in seconds.",
  body: String.raw`
## What is scientific notation?

**Scientific notation** writes a number as a value between 1 and 10 multiplied by a power of 10. In symbols:

\[ a \times 10^{n}, \qquad 1 \le |a| < 10, \quad n \text{ an integer} \]

So 4,500,000 becomes \(4.5 \times 10^{6}\), and 0.00072 becomes \(7.2 \times 10^{-4}\). The first part, \(a\), is called the **coefficient** (or significand); the power \(n\) tells you how many places the decimal point moved. In the UK the same idea is often called **standard form**.

## The intuition: counting decimal places

Every power of 10 is a shift of the decimal point. Multiplying by \(10^{3}\) moves it three places right (×1,000); multiplying by \(10^{-3}\) moves it three places left (÷1,000).

That makes scientific notation a kind of shorthand for "how big is this, roughly?" You can compare the mass of the Earth (about \(5.97 \times 10^{24}\) kg) with the mass of an electron (about \(9.11 \times 10^{-31}\) kg) just by glancing at the exponents: 24 versus −31, a gap of 55 powers of ten.

## How to convert a number to scientific notation

1. **Move the decimal point** until exactly one non-zero digit is to its left.
2. **Count the moves.** That count is the size of the exponent.
3. **Choose the sign.** If the original number was large (10 or more), the exponent is positive. If it was small (less than 1), the exponent is negative.

Examples:

- \(93{,}000{,}000 = 9.3 \times 10^{7}\) (the point moved 7 places left).
- \(0.00000052 = 5.2 \times 10^{-7}\) (the point moved 7 places right).
- \(6.8 = 6.8 \times 10^{0}\), since \(10^{0} = 1\).

To convert back, do the reverse: a positive exponent moves the point right, a negative exponent moves it left, filling gaps with zeros. So \(3.06 \times 10^{-3} = 0.00306\).

## Multiplying and dividing in scientific notation

This is where the notation earns its keep, because the exponent rules do most of the work:

\[ (a \times 10^{m})(b \times 10^{n}) = (a \cdot b) \times 10^{m+n} \]

\[ \frac{a \times 10^{m}}{b \times 10^{n}} = \frac{a}{b} \times 10^{m-n} \]

**Worked example 1 (multiply).** \((3 \times 10^{4}) \times (5 \times 10^{6})\)

1. Multiply the coefficients: \(3 \times 5 = 15\).
2. Add the exponents: \(4 + 6 = 10\), giving \(15 \times 10^{10}\).
3. Fix the coefficient so it's between 1 and 10: \(15 = 1.5 \times 10^{1}\), so the answer is \(1.5 \times 10^{11}\).

**Worked example 2 (divide).** \(\dfrac{8.4 \times 10^{5}}{2.1 \times 10^{-3}}\)

1. Divide the coefficients: \(8.4 / 2.1 = 4\).
2. Subtract the exponents: \(5 - (-3) = 8\).
3. Answer: \(4 \times 10^{8}\).

## Adding and subtracting

To add or subtract, the powers of ten must match first, just as you need a common denominator to add fractions.

**Worked example 3.** \(3.2 \times 10^{5} + 4.1 \times 10^{4}\)

1. Rewrite the smaller one with the larger exponent: \(4.1 \times 10^{4} = 0.41 \times 10^{5}\).
2. Add the coefficients: \(3.2 + 0.41 = 3.61\).
3. Answer: \(3.61 \times 10^{5}\).

## Where you'll see it

- **Chemistry:** [Avogadro's number](/guides/avogadros-number) is exactly \(6.02214076 \times 10^{23}\) per mole.
- **Physics:** the speed of light is exactly \(2.99792458 \times 10^{8}\) m/s, and [Planck's constant](/guides/plancks-constant) is exactly \(6.62607015 \times 10^{-34}\) J·s.
- **Calculators and code:** a display of "1.5E11" or "1.5e11" means \(1.5 \times 10^{11}\).
- **Measurement:** scientific notation makes [significant figures](/guides/significant-figures-rules) unambiguous. Writing \(1.20 \times 10^{3}\) says you measured three significant figures; "1200" leaves it unclear.

## Orders of magnitude: a size table

Scientific notation makes it easy to compare things of wildly different sizes. Each step of one in the exponent is a factor of ten.

| Object | Approximate size |
| --- | --- |
| Hydrogen atom (diameter) | \(1 \times 10^{-10}\) m |
| Human hair (width) | \(1 \times 10^{-4}\) m |
| Adult person (height) | \(1.7 \times 10^{0}\) m |
| Earth (diameter) | \(1.27 \times 10^{7}\) m |
| Earth to the Sun | \(1.50 \times 10^{11}\) m |
| One light-year | \(9.46 \times 10^{15}\) m |

To compare two sizes, divide them and subtract the exponents. The Earth–Sun distance is about \(10^{11} / 10^{7} = 10^{4}\), or roughly ten thousand, Earth diameters.

## Practice problems

1. **Write 0.000045 in scientific notation.** **Answer:** \(4.5 \times 10^{-5}\). The decimal moves 5 places right, so the exponent is \(-5\).
2. **Write 6,020,000.** **Answer:** \(6.02 \times 10^{6}\).
3. **\((3 \times 10^{4}) \times (5 \times 10^{6})\).** **Answer:** \(15 \times 10^{10}\), which normalises to \(1.5 \times 10^{11}\).
4. **\((8 \times 10^{9}) \div (2 \times 10^{-3})\).** **Answer:** \(4 \times 10^{12}\). Subtracting a negative exponent adds: \(9 - (-3) = 12\).
5. **\(2.5 \times 10^{3} + 4 \times 10^{2}\).** **Answer:** rewrite as \(2.5 \times 10^{3} + 0.4 \times 10^{3} = 2.9 \times 10^{3}\).

If problem 3 caught you out, remember the last step: the number in front must be at least 1 and less than 10.

## Common mistakes

- **Coefficient out of range.** \(15 \times 10^{10}\) and \(0.5 \times 10^{3}\) are correct values but not proper scientific notation. Adjust to \(1.5 \times 10^{11}\) and \(5 \times 10^{2}\).
- **Wrong sign on the exponent.** Small numbers (less than 1) get negative exponents. \(0.004\) is \(4 \times 10^{-3}\), not \(4 \times 10^{3}\).
- **Adding exponents when adding numbers.** You only add exponents when multiplying. For addition, match the exponents first.
- **Typing it into a calculator wrong.** Enter \(3 \times 10^{8}\) as <code>3 EE 8</code> (or <code>3E8</code>), not <code>3 × 10 EE 8</code>, which gives a value ten times too big.

## A short history

The idea of naming huge numbers by powers is ancient. In *The Sand Reckoner*, **Archimedes** set out a system of "orders" of numbers to estimate how many grains of sand would fill the universe, arriving at a figure equivalent to about \(10^{63}\). Modern exponent notation came much later, with **René Descartes** popularising the raised-number style in the 17th century. Archimedes and Descartes are both among our [Math tutors](/app/explore?tag=Mathematics), and you can ask [Archimedes](/app/c/archimedes) how he counted the sand.

## Practise it with an AI tutor

> "Give me ten numbers to convert to scientific notation, mixing huge and tiny ones. Check each answer and explain any mistake."

> "Quiz me on multiplying and dividing in scientific notation. Make me normalise the coefficient every time."

> "I'm doing chemistry homework with moles. Walk me through a calculation with Avogadro's number, one step at a time, letting me do the arithmetic."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard algebra and chemistry references (OpenStax Prealgebra and Chemistry 2e) and checked by recomputing each worked example; physical constants are the exact SI values published by NIST.",
  faq: [
    {
      q: "What is scientific notation in simple terms?",
      a: "It's a way to write any number as a value between 1 and 10 times a power of 10, such as 4.5 × 10⁶ for 4,500,000.",
    },
    {
      q: "How do you write 0.0005 in scientific notation?",
      a: "Move the decimal point 4 places right to get 5, so 0.0005 = 5 × 10⁻⁴.",
    },
    {
      q: "How do you multiply numbers in scientific notation?",
      a: "Multiply the coefficients, add the exponents, then adjust so the coefficient is between 1 and 10. (3 × 10⁴)(5 × 10⁶) = 1.5 × 10¹¹.",
    },
    {
      q: "How do you add numbers in scientific notation?",
      a: "Rewrite them with the same power of 10, add the coefficients, and keep that power. 3.2 × 10⁵ + 4.1 × 10⁴ = 3.61 × 10⁵.",
    },
    {
      q: "What does E mean on a calculator?",
      a: "E (or e) means 'times ten to the power'. 2.5E-3 is 2.5 × 10⁻³, or 0.0025.",
    },
    {
      q: "Is scientific notation the same as standard form?",
      a: "In the UK, yes: 'standard form' means scientific notation. In the US, 'standard form' usually means a number written out normally, like 4,500,000.",
    },
  ],
  sources: [
    { label: "OpenStax: Prealgebra 2e", url: "https://openstax.org/details/books/prealgebra-2e" },
    { label: "OpenStax: Chemistry 2e", url: "https://openstax.org/details/books/chemistry-2e" },
    { label: "NIST: Fundamental physical constants", url: "https://physics.nist.gov/cuu/Constants/" },
    { label: "Wikipedia: Scientific notation", url: "https://en.wikipedia.org/wiki/Scientific_notation" },
  ],
  related: ["significant-figures-rules", "avogadros-number", "what-is-a-logarithm"],
};
