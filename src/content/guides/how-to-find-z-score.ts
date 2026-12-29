import type { Guide } from "./types";

export const howToFindZScore: Guide = {
  slug: "how-to-find-z-score",
  kind: "howto",
  title: "How to Find a Z-Score: Formula, Z-Table and Worked Examples",
  seoTitle: "How to Find a Z-Score: Formula and Examples",
  description:
    "The z-score formula, how to read a z-table, what negative z-scores mean, and worked examples for percentiles, comparing scores and working backwards.",
  keyword: "how to find z score",
  keywords: [
    "how to find z score",
    "how to find the z score statistics",
    "z score formula",
    "how to calculate z score",
    "how to read a z table",
    "negative z score",
    "what is a z score",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "A z-score tells you how many standard deviations a value sits above or below the mean. It turns any normal distribution into the same standard one, so you can find percentiles and compare scores from completely different tests.",
  body: String.raw`
## What is a z-score?

**A z-score is the number of standard deviations a value is from the mean. To find it, subtract the mean from the value and divide by the standard deviation: \( z = \frac{x - \mu}{\sigma} \).**

- A **positive** z-score means the value is above the mean.
- A **negative** z-score means it is below the mean.
- A z-score of **0** means the value equals the mean.

A z-score of 2 means "two standard deviations above average", whatever the units: centimetres, exam marks or seconds. That's what makes z-scores useful: they put everything on one common scale.

## The z-score formula

For a population with mean \(\mu\) and standard deviation \(\sigma\):

\[ z = \frac{x - \mu}{\sigma} \]

For a sample with mean \(\bar{x}\) and standard deviation \(s\), the idea is the same:

\[ z = \frac{x - \bar{x}}{s} \]

## How to find a z-score: step by step

1. **Find the mean** of the data (or use the one you're given).
2. **Find the standard deviation.**
3. **Subtract the mean from your value.** This is how far it is from average, in the original units.
4. **Divide by the standard deviation.** This converts the distance into standard deviations.

### Worked example 1: a test score

A test has a mean of 70 and a standard deviation of 8. You scored 82.

\[ z = \frac{82 - 70}{8} = \frac{12}{8} = 1.5 \]

Your score is 1.5 standard deviations above the mean.

### Worked example 2: a negative z-score

A classmate scored 62 on the same test.

\[ z = \frac{62 - 70}{8} = \frac{-8}{8} = -1 \]

A z-score of −1 means one standard deviation **below** the mean. Negative z-scores are completely normal; about half of all values have one.

## How to read a z-table

If the data are roughly **normally distributed** (the bell curve), a z-score tells you what fraction of values lie below it. You look this up in a **standard normal table**, or z-table.

Most z-tables give the area to the **left** of \(z\), which is the proportion of values below it:

1. **Split the z-score** into its first decimal and its second decimal. For \(z = 1.50\), that's row 1.5 and column 0.00.
2. **Find the row and column** and read the number where they meet.
3. That number is \(P(Z < z)\).

For \(z = 1.5\), the table gives **0.9332**. So 93.32% of students scored below 82: you're at about the 93rd percentile.

For \(z = -1\), the table gives **0.1587**. About 15.9% of students scored below 62.

Some useful values to remember:

| \(z\) | Area to the left | Meaning |
|---|---|---|
| −2 | 0.0228 | Bottom 2.3% |
| −1 | 0.1587 | Bottom 15.9% |
| 0 | 0.5000 | Exactly the middle |
| 1 | 0.8413 | Top 15.9% above |
| 1.96 | 0.9750 | Top 2.5% above |
| 2 | 0.9772 | Top 2.3% above |

These match the **68–95–99.7 rule**: about 68% of values are within 1 standard deviation of the mean, 95% within 2 and 99.7% within 3.

### Areas to the right and in between

- **Area to the right** (above \(z\)): \(1 - P(Z < z)\). Above 82: \(1 - 0.9332 = 0.0668\), so about 6.7% scored higher than you.
- **Area between two z-scores**: subtract the smaller left-area from the larger. Between 62 and 82 (\(z = -1\) and \(z = 1.5\)): \(0.9332 - 0.1587 = 0.7745\), so about 77.5% of students scored between them.

## Comparing scores from different tests

You scored 82 in a physics test (mean 70, SD 8) and 75 in a chemistry test (mean 65, SD 4). Which was the better result?

\[ z_{\text{physics}} = \frac{82 - 70}{8} = 1.5 \qquad z_{\text{chemistry}} = \frac{75 - 65}{4} = 2.5 \]

The chemistry score is 2.5 standard deviations above its mean, compared with 1.5 for physics. Even though 75 is a lower number than 82, it was the more impressive result relative to the class.

## Working backwards: from z-score to value

Rearrange the formula to find the value for a given z-score:

\[ x = \mu + z\sigma \]

Suppose a scholarship goes to the top 10% of the test. The z-score with 90% of the area to its left is about 1.28, so the cut-off is

\[ x = 70 + 1.28 \times 8 = 80.24 \]

A score of about 80 or more makes the top 10%.

## When z-scores and z-tables apply

- You can **always** calculate a z-score; it just measures distance from the mean in standard deviations.
- You should only use the **z-table** to turn it into a percentage if the data are roughly **normal**. For strongly skewed data (incomes, waiting times), the percentages will be wrong.
- In hypothesis testing, a z-score is often the **test statistic**, and the z-table gives the p-value. See [how to find the p-value](/guides/how-to-find-p-value).

## Common mistakes

- **Subtracting the wrong way round.** It's value minus mean, so values below the mean give negative z.
- **Dividing by the variance instead of the standard deviation.** If you're given the variance, take its square root first.
- **Reading the table as the area to the right.** Check what your table shows: most show the area to the left.
- **Forgetting the sign** when looking up a negative z-score.

## Practise it with an AI tutor

Z-scores become automatic after a handful of problems:

> Give me a mean, a standard deviation and a value. Ask me for the z-score and the percentile, then check each step.

> Give me two test results from different classes and ask me which one is better relative to the class. Make me justify it with z-scores.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*

Related: [descriptive statistics](/guides/descriptive-statistics), [the null hypothesis](/guides/null-hypothesis) and [how to find the mean, median, mode and range](/guides/how-to-find-mean-median-mode-range).
`,
  methodology:
    "Formulas follow OpenStax Introductory Statistics. Standard normal areas were computed from the normal CDF in code and match published z-tables to four decimal places.",
  faq: [
    {
      q: "What is the formula for a z-score?",
      a: "z = (x − μ) ÷ σ: the value minus the mean, divided by the standard deviation. For a sample, use the sample mean and sample standard deviation.",
    },
    {
      q: "What does a negative z-score mean?",
      a: "The value is below the mean. A z-score of −1 means one standard deviation below average; about 15.9% of a normal distribution lies below it.",
    },
    {
      q: "What is a good z-score?",
      a: "It depends on what you want. In exams, higher is better: z = 1 beats about 84% of a normal distribution and z = 2 beats about 98%.",
    },
    {
      q: "How do you find the percentile from a z-score?",
      a: "Look up the z-score in a standard normal table (area to the left) and multiply by 100. For z = 1.5 the area is 0.9332, the 93rd percentile.",
    },
    {
      q: "Can a z-score be more than 3?",
      a: "Yes, but in normal data it's rare: only about 0.3% of values are more than 3 standard deviations from the mean. Such values are often flagged as possible outliers.",
    },
    {
      q: "What is the difference between a z-score and a t-score?",
      a: "Both measure distance from the mean in standard errors. In hypothesis tests you use z when the population standard deviation is known (or the sample is large) and t when you estimate it from a small sample.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Introductory Statistics, The Standard Normal Distribution",
      url: "https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution",
    },
    {
      label: "NIST/SEMATECH e-Handbook: Normal Distribution",
      url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm",
    },
  ],
  related: [
    "how-to-find-p-value",
    "descriptive-statistics",
    "null-hypothesis",
    "how-to-find-mean-median-mode-range",
  ],
};
