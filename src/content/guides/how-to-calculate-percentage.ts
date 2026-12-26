import type { Guide } from "./types";

export const howToCalculatePercentage: Guide = {
  slug: "how-to-calculate-percentage",
  kind: "explainer",
  title: "How to Calculate Percentage: Formulas and Worked Examples",
  seoTitle: "How to Calculate Percentage (With Easy Examples)",
  description:
    "How to calculate a percentage of a number, what percent one number is of another, percentage increase and decrease, and reverse percentages.",
  keyword: "how to calculate percentage",
  keywords: [
    "how to calculate percentage",
    "percentage formula",
    "how to find the percentage of a number",
    "percentage increase formula",
    "percentage decrease",
    "reverse percentage",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Percentages are everywhere: discounts, tips, test scores, interest rates. Four formulas cover almost every question you'll meet, and one mental shortcut makes most of them doable in your head.",
  body: String.raw`
## What is a percentage?

**A percentage is a number out of 100.** "Per cent" literally means "per hundred", so 25% means 25 out of every 100, or \(\tfrac{25}{100} = 0.25\).

That one idea gives you the key move for every percentage problem: **convert the percentage to a decimal by dividing by 100**. 18% becomes 0.18, 5% becomes 0.05, and 150% becomes 1.5.

## The intuition: percentages compare things fairly

Scoring 30 on one test and 45 on another tells you little until you know the totals. If the first was out of 40 and the second out of 60, you scored 75% on both. Percentages put everything on the same scale of 100, which is why shops, banks and teachers use them.

A useful mental anchor: **10% is just the number divided by 10**. From 10% you can build almost anything. 5% is half of that, 20% is double, and 15% is 10% plus 5%.

## The four percentage formulas

**1. Finding a percentage of a number**

\[ \text{part} = \frac{\text{percent}}{100} \times \text{whole} \]

**2. Finding what percent one number is of another**

\[ \text{percent} = \frac{\text{part}}{\text{whole}} \times 100 \]

**3. Percentage increase or decrease**

\[ \text{percent change} = \frac{\text{new} - \text{old}}{\text{old}} \times 100 \]

A positive answer is an increase and a negative one is a decrease.

**4. Reverse percentages (finding the original)**

\[ \text{original} = \frac{\text{final}}{\text{multiplier}} \]

Here the multiplier is \(1 + \tfrac{p}{100}\) after an increase of \(p\%\), or \(1 - \tfrac{p}{100}\) after a decrease.

## Worked examples

**What is 18% of 250?**

\(0.18 \times 250 = 45\). Mental check: 10% of 250 is 25, so 20% is 50, and 18% should be a bit less: 45 fits.

**30 is what percent of 120?**

\(\tfrac{30}{120} \times 100 = 25\%\).

**A price rises from 80 to 92. What's the percentage increase?**

\(\tfrac{92 - 80}{80} \times 100 = \tfrac{12}{80} \times 100 = 15\%\).

**After a 20% discount a jacket costs 64. What was the original price?**

A 20% discount leaves 80% of the price, so the multiplier is 0.8. Then \(64 \div 0.8 = 80\). Check: 20% of 80 is 16, and \(80 - 16 = 64\). ✓

**Tip: a restaurant bill of 46 with a 15% tip.**

10% is 4.60, 5% is 2.30, so 15% is 6.90. That's a total of 52.90.

## Percentages, fractions and decimals

Every percentage can be written three ways. Being able to switch between them makes most problems easier, because some are simpler as fractions and others as decimals.

| Percentage | Decimal | Fraction |
|---|---|---|
| 1% | 0.01 | 1/100 |
| 5% | 0.05 | 1/20 |
| 10% | 0.1 | 1/10 |
| 12.5% | 0.125 | 1/8 |
| 20% | 0.2 | 1/5 |
| 25% | 0.25 | 1/4 |
| 33⅓% | 0.333… | 1/3 |
| 50% | 0.5 | 1/2 |
| 75% | 0.75 | 3/4 |
| 150% | 1.5 | 3/2 |

To turn a fraction into a percentage, divide and multiply by 100: \(\tfrac{3}{8} = 0.375 = 37.5\%\). Knowing that 25% is a quarter means "25% of 48" is just \(48 \div 4 = 12\), with no calculator needed.

## Percentages in everyday life

**Sales tax and VAT.** To add 20% tax to a price of 45, multiply by 1.2: \(45 \times 1.2 = 54\). To remove the tax from a total of 54, divide by 1.2.

**Simple interest.** Saving 2,000 at 3% a year earns \(0.03 \times 2{,}000 = 60\) in a year.

**Compound interest.** If interest is added each year, you earn interest on your interest. After 3 years at 3% the balance is \(2{,}000 \times 1.03^3 \approx 2{,}185.45\), not \(2{,}180\). This repeated multiplication is exponential growth.

**Test scores.** 42 out of 56 is \(\tfrac{42}{56} \times 100 = 75\%\).

**Statistics in the news.** "Risk doubled" can mean going from 1% to 2%, a rise of one percentage point. Always ask what the starting value was.

## Common mistakes

- **Taking the percentage of the wrong number.** Percentage change always divides by the *original* value, not the new one.
- **Reversing a discount by adding the same percentage back.** If 80 drops by 20% to 64, adding 20% to 64 gives 76.80, not 80. Divide by the multiplier instead.
- **Adding percentages that apply one after another.** A 10% rise followed by another 10% rise is a 21% rise in total (\(1.1 \times 1.1 = 1.21\)), not 20%.
- **Mixing up percentage points and percent.** An interest rate going from 2% to 3% is a rise of 1 *percentage point*, but a 50% increase in the rate.

## A short history of the percentage

Fractions of a hundred go back to ancient Rome, where the emperor Augustus taxed goods sold at auction at \(\tfrac{1}{100}\). Medieval Italian merchants calculated interest "per cento", and the symbol % evolved from handwritten abbreviations of that phrase over several centuries. Decimals, popularised in Europe by Simon Stevin in the late 1500s, made percentage arithmetic much easier.

Percentages are also the first step into deeper ideas: compound interest leads to exponential growth and the number \(e\), which **Leonhard Euler** studied in detail. You can work through problems like these with Sippa's [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me ten percentage questions that mix all four types (percent of, what percent, increase/decrease, reverse). Let me answer each before showing the solution."

> "I keep getting reverse percentages wrong. Ask me questions until I can explain why you divide by 0.8 after a 20% discount."

> "Quiz me on mental percentages for tips and discounts. Time me in your head and tell me if I took a shortcut that wouldn't always work."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard arithmetic definitions (OpenStax Prealgebra) and checked for accuracy. Every worked example was verified by calculation.",
  faq: [
    {
      q: "How do I calculate a percentage of a number?",
      a: "Divide the percentage by 100 to get a decimal, then multiply by the number. For example, 18% of 250 is 0.18 × 250 = 45.",
    },
    {
      q: "How do I work out what percentage one number is of another?",
      a: "Divide the part by the whole and multiply by 100. For example, 30 out of 120 is 30 ÷ 120 × 100 = 25%.",
    },
    {
      q: "What is the formula for percentage increase?",
      a: "Percentage increase = (new value − old value) ÷ old value × 100. A rise from 80 to 92 is 12 ÷ 80 × 100 = 15%.",
    },
    {
      q: "How do I calculate a percentage decrease?",
      a: "Use the same formula: (new − old) ÷ old × 100. The answer is negative, which shows a decrease. From 50 to 40 is −20%, a 20% decrease.",
    },
    {
      q: "How do I find the original price before a discount?",
      a: "Divide the sale price by the multiplier. After a 20% discount you pay 80% (0.8), so a sale price of 64 means an original price of 64 ÷ 0.8 = 80.",
    },
    {
      q: "What's the easiest way to calculate percentages in your head?",
      a: "Find 10% by dividing by 10, then build from there: 5% is half of 10%, 20% is double, and 15% is 10% + 5%.",
    },
  ],
  sources: [
    { label: "OpenStax Prealgebra 2e", url: "https://openstax.org/details/books/prealgebra-2e" },
    { label: "Percentage (Wikipedia)", url: "https://en.wikipedia.org/wiki/Percentage" },
  ],
  related: ["how-to-get-better-at-math", "what-is-a-logarithm", "order-of-math-classes"],
};
