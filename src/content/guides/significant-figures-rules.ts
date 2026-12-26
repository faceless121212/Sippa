import type { Guide } from "./types";

export const significantFiguresRules: Guide = {
  slug: "significant-figures-rules",
  kind: "explainer",
  title: "Significant Figures Rules: How to Count and Round Sig Figs",
  seoTitle: "Significant Figures Rules: Counting and Rounding",
  description:
    "The significant figures rules made simple: how to count sig figs, the rules for zeros, and how to round answers when you multiply, divide, add or subtract.",
  keyword: "significant figures rules",
  keywords: [
    "significant figures rules",
    "sig fig rules",
    "how to count significant figures",
    "significant figures multiplication",
    "significant figures addition",
    "are trailing zeros significant",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: 'Significant figures are how scientists say "this is how precisely I measured". Five rules for counting and two for calculating cover nearly every exam question.',
  body: String.raw`
## What are significant figures?

**Significant figures (sig figs) are the digits in a measured number that carry real information about its precision.** If a ruler reads 12.3 cm, the 1, 2 and 3 are all meaningful: you're confident to the nearest millimetre. Writing 12.3000 cm would claim precision you don't have.

Sig figs matter in chemistry and physics because every measurement has limits. When you calculate with measurements, your answer can't be more precise than the data that went in. Sig fig rules are a quick way to respect that.

## An everyday way to picture it

Suppose a friend says a trip took "about 2 hours". If you report it as "2.000 hours", you've invented precision. If your stopwatch says 2 hours, 3 minutes and 15 seconds, then "2.054 hours" is honest. The number of digits you write is a promise about how well you know the value.

## The rules for counting significant figures

1. **All non-zero digits are significant.** 4.56 has 3 sig figs.
2. **Zeros between non-zero digits are significant.** 1,005 has 4 sig figs; 2.03 has 3.
3. **Leading zeros are never significant.** They only place the decimal point. 0.0045 has 2 sig figs.
4. **Trailing zeros after a decimal point are significant.** 4.500 has 4 sig figs; 0.00450 has 3.
5. **Trailing zeros in a whole number without a decimal point are ambiguous.** 1,200 could have 2, 3 or 4 sig figs. Write it in scientific notation to be clear: \( 1.2 \times 10^3 \) (2 sig figs) or \( 1.200 \times 10^3 \) (4 sig figs). A trailing decimal point, as in "1200.", signals that all 4 digits count.

**Exact numbers** have unlimited significant figures. Counted items (12 eggs) and defined conversions (1 m = 100 cm, 1 inch = 2.54 cm exactly) never limit your answer.

### Quick check

| Number | Sig figs | Why |
|---|---|---|
| 507 | 3 | Zero between non-zeros counts |
| 0.0089 | 2 | Leading zeros don't count |
| 3.40 | 3 | Trailing zero after the decimal counts |
| 6.022 × 10²³ | 4 | Only the coefficient is counted |
| 1,500 | 2 (ambiguous) | Trailing zeros, no decimal point |

## The rules for calculating with significant figures

### Multiplying and dividing: fewest sig figs

The answer has the same number of **significant figures** as the measurement with the fewest.

\[ 12.0 \times 3.4 = 40.8 \rightarrow 41 \]

12.0 has 3 sig figs and 3.4 has 2, so the answer is rounded to 2 sig figs: 41.

### Adding and subtracting: fewest decimal places

Here what matters is **decimal places**, not sig figs. The answer keeps as many decimal places as the measurement with the fewest.

\[ 12.11 + 0.3 = 12.41 \rightarrow 12.4 \]

0.3 is only known to one decimal place, so the answer is too.

### Worked example with several steps

A rectangle measures 2.50 cm by 3.1416 cm. What's its area?

1. Multiply: \( 2.50 \times 3.1416 = 7.854 \)
2. Count sig figs: 2.50 has 3; 3.1416 has 5. The fewest is 3.
3. Round to 3 sig figs: **7.85 cm²**.

Now subtract: \( 25.1 - 3.256 = 21.844 \). 25.1 has one decimal place, so the answer is **21.8**.

In multi-step problems, **keep extra digits in your intermediate results** and round only at the end. Rounding at every step lets errors pile up.

## Rounding rules

- If the first digit you drop is 5 or more, round up: 7.856 to 3 sig figs is 7.86.
- If it's less than 5, leave the last kept digit alone: 7.854 becomes 7.85.
- Some textbooks round an exact 5 to the nearest even digit ("round half to even") to avoid bias. Follow whichever your course uses.

## Common mistakes

- **Counting leading zeros.** 0.004 has 1 sig fig, not 4.
- **Using the sig fig rule for addition.** Addition and subtraction go by decimal places.
- **Rounding too early.** Keep guard digits until the final answer.
- **Letting exact numbers limit the answer.** "3 trials" or "100 cm in a metre" don't reduce precision.
- **Copying every digit from the calculator.** A calculator showing 6.3839999 does not mean you measured that precisely.

## A short history

The idea that a number's digits reflect measurement precision grew with experimental science. Antoine Lavoisier, often called the father of modern chemistry, built his reputation on painstakingly precise weighing, using balances to show that mass is conserved in reactions. Careful measurement, honestly reported, is the habit sig figs formalise. Today the rules are a simplified form of the uncertainty analysis described in international guidance such as the GUM (Guide to the Expression of Uncertainty in Measurement).

You can talk to Lavoisier and other pioneers of measurement on Sippa's [Chemistry tutors](/app/explore?tag=Chemistry) page. Sig figs come up constantly in [molarity calculations](/guides/how-to-calculate-molarity) and [percent yield](/guides/how-to-find-percent-yield) problems.

## Practise it with an AI tutor

Sig figs become automatic with practice. Try:

> Give me 10 numbers and ask me how many significant figures each has. Include tricky zeros and scientific notation. Don't reveal answers until I reply.

> Give me five calculations mixing multiplication, division, addition and subtraction with measured values. After I answer, tell me whether I rounded correctly and why.

> I always confuse the addition rule and the multiplication rule. Quiz me until I get five in a row right.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard introductory chemistry and physics conventions (OpenStax Chemistry 2e) and the NIST guidance on measurement uncertainty. All worked examples were recalculated with a script.",
  faq: [
    {
      q: "What are the rules for significant figures?",
      a: "Non-zero digits count; zeros between them count; leading zeros don't; trailing zeros after a decimal point do; trailing zeros in a whole number without a decimal point are ambiguous.",
    },
    {
      q: "Are trailing zeros significant?",
      a: "Yes if there's a decimal point (4.500 has 4 sig figs). In a whole number without a decimal point, like 1,200, they're ambiguous; scientific notation removes the doubt.",
    },
    {
      q: "How many significant figures are in 0.00450?",
      a: "Three. The leading zeros don't count, but the trailing zero after the 5 does.",
    },
    {
      q: "How do you use significant figures when multiplying?",
      a: "Round the answer to the same number of significant figures as the measurement with the fewest. 12.0 × 3.4 = 40.8, which rounds to 41.",
    },
    {
      q: "How do you use significant figures when adding?",
      a: "Round the answer to the fewest decimal places among the numbers being added. 12.11 + 0.3 = 12.41, which rounds to 12.4.",
    },
    {
      q: "Do exact numbers affect significant figures?",
      a: "No. Counted quantities and defined conversion factors are exact and have unlimited significant figures.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e: Measurement uncertainty",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    {
      label: "NIST: Uncertainty of measurement results",
      url: "https://physics.nist.gov/cuu/Uncertainty/index.html",
    },
    { label: "Khan Academy: Chemistry", url: "https://www.khanacademy.org/science/chemistry" },
  ],
  related: ["how-to-calculate-molarity", "how-to-find-percent-yield", "avogadros-number"],
};
