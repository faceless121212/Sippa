import type { Guide } from "./types";

export const meanAbsoluteDeviation: Guide = {
  slug: "mean-absolute-deviation",
  kind: "howto",
  title: "How to Find the Mean Absolute Deviation (MAD), Step by Step",
  seoTitle: "How to Find Mean Absolute Deviation (MAD) in Math",
  description:
    "How to find the mean absolute deviation (MAD) in four steps, what it tells you, and how it compares with variance, standard deviation and percentiles.",
  keyword: "how to find mad in math",
  keywords: [
    "how to find mad in math",
    "mean absolute deviation",
    "how to find mean absolute deviation",
    "mad formula",
    "mean absolute deviation vs standard deviation",
    "how to find the variance",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "The mean absolute deviation is the average distance of your data from its mean. It answers a simple question: how spread out are these numbers, typically? Four steps and one table get you there.",
  body: String.raw`
## What is the mean absolute deviation?

**The mean absolute deviation (MAD) is the average distance between each data value and the mean.** A small MAD means the values cluster tightly around the mean; a large MAD means they're spread out.

Two classes can have the same average score but feel completely different. In one, everyone scored close to 80. In the other, half scored 60 and half scored 100. The mean is 80 both times; the MAD is what tells them apart.

The formula, for \(n\) values \(x_1, x_2, \dots, x_n\) with mean \(\bar{x}\):

\[ \text{MAD} = \frac{\sum |x_i - \bar{x}|}{n} \]

The vertical bars mean **absolute value**: drop any minus sign, because we care about distance, not direction.

## How to find the MAD in four steps

1. **Find the mean.** Add the values and divide by how many there are.
2. **Find each distance from the mean.** Subtract the mean from each value and take the absolute value.
3. **Add up the distances.**
4. **Divide by the number of values.** That's the MAD.

## Worked example

**Find the MAD of 4, 7, 8, 10, 11.**

**Step 1, the mean:** \(\bar{x} = \tfrac{4 + 7 + 8 + 10 + 11}{5} = \tfrac{40}{5} = 8\).

**Steps 2 and 3, the distances:** a table keeps this tidy.

| Value \(x\) | \(x - \bar{x}\) | Distance \(|x - \bar{x}|\) |
|---|---|---|
| 4 | −4 | 4 |
| 7 | −1 | 1 |
| 8 | 0 | 0 |
| 10 | 2 | 2 |
| 11 | 3 | 3 |
| | **Sum** | **10** |

**Step 4:** \(\text{MAD} = \tfrac{10}{5} = 2\).

On average, each value is 2 away from the mean of 8.

Notice the middle column adds to zero (\(-4 - 1 + 0 + 2 + 3 = 0\)). That always happens, which is exactly why we take absolute values: without them, the "average deviation" would always be 0.

## Comparing two data sets

**Class A scored 70, 75, 80, 85, 90. Class B scored 60, 70, 80, 90, 100. Which class is more consistent?**

Both means are 80.

- Class A distances: 10, 5, 0, 5, 10. Sum 30, so \(\text{MAD} = \tfrac{30}{5} = 6\).
- Class B distances: 20, 10, 0, 10, 20. Sum 60, so \(\text{MAD} = \tfrac{60}{5} = 12\).

Class A's scores are typically 6 points from the mean; Class B's are 12 points away. Class A is more consistent, even though the averages are identical. This is the kind of comparison MAD questions on tests are really after.

## An example with decimals

**Find the MAD of 2.5, 3, 4.5, 6.**

The mean is \(\tfrac{16}{4} = 4\). The distances are 1.5, 1, 0.5 and 2, which add to 5. So \(\text{MAD} = \tfrac{5}{4} = 1.25\).

## MAD vs variance and standard deviation

**Variance** and **standard deviation** measure spread too, but they *square* each deviation instead of taking its absolute value.

\[ \sigma^2 = \frac{\sum (x_i - \bar{x})^2}{n} \qquad \sigma = \sqrt{\sigma^2} \]

For our first data set (4, 7, 8, 10, 11), the squared deviations are 16, 1, 0, 4 and 9, which add to 30:

- **Population variance:** \(\tfrac{30}{5} = 6\)
- **Population standard deviation:** \(\sqrt{6} \approx 2.45\)
- **MAD:** 2

If the five values are a *sample* from a bigger population, statisticians divide by \(n - 1\) instead: sample variance \(\tfrac{30}{4} = 7.5\) and sample standard deviation \(\sqrt{7.5} \approx 2.74\).

| | MAD | Standard deviation |
|---|---|---|
| Uses | Absolute values | Squares, then a square root |
| Effect of outliers | Smaller | Larger (squaring magnifies big gaps) |
| Easy to explain | Very ("average distance") | Less so |
| Used in advanced statistics | Rarely | Almost always |

The standard deviation is usually a bit larger than the MAD for the same data (here 2.45 vs 2). Middle-school courses start with MAD because it's intuitive; high school and college statistics switch to standard deviation because it has nicer mathematical properties, including its role in the normal distribution and z-scores.

**Don't confuse MAD with the median absolute deviation**, sometimes also abbreviated MAD: that one uses the median instead of the mean and is popular in robust statistics. If a question says "mean absolute deviation", use the method above.

## Where percentiles fit in

Spread can also be described by **position** rather than distance. A **percentile** tells you what percentage of the data falls below a value. In the ten values 2, 4, 5, 7, 8, 9, 11, 12, 14, 15, six values are below 11, so 11 sits at about the **60th percentile**. The 25th and 75th percentiles (the quartiles) mark off the middle half of the data, and the gap between them, the interquartile range, is another common measure of spread. Different textbooks use slightly different percentile conventions, so check which one your course uses.

## Common mistakes

- **Forgetting the absolute value.** If your deviations sum to zero and you get a MAD of 0, you skipped it.
- **Dividing by the wrong number.** Divide the sum of distances by how many values there are, not by the mean.
- **Rounding the mean too early.** If the mean is 6.333…, keep the fraction or several decimals until the end.
- **Mixing up MAD and range.** The range (largest minus smallest) only uses two values. MAD uses every value. For a refresher on the mean, median and range, see [how to find mean, median, mode and range](/guides/how-to-find-mean-median-mode-range), or our overview of [descriptive statistics](/guides/descriptive-statistics).

## A short history

How to measure error was a live debate in the 18th century. **Pierre-Simon Laplace** built his first model of errors on absolute deviations in 1774. In 1809 **Carl Friedrich Gauss** argued for squared errors instead, which led to least squares and the normal distribution, and the standard deviation won. MAD survived as the easiest measure of spread to understand. Ask [Carl Friedrich Gauss](/app/c/carl-friedrich-gauss) why he preferred squares, or browse our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me two small data sets with the same mean and ask me which is more spread out. Let me compute both MADs before you check."

> "Show me how one outlier changes the MAD and the standard deviation, using a data set I can do by hand."

> "Quiz me on the four MAD steps with decimals, and stop me if I round too early."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard definitions in introductory statistics (OpenStax Introductory Statistics) and checked for accuracy. Every worked example, including the variance and standard deviation figures, was verified by calculation.",
  faq: [
    {
      q: "How do you find the mean absolute deviation?",
      a: "Find the mean, find each value's distance from the mean (ignoring minus signs), add the distances, and divide by the number of values. For 4, 7, 8, 10, 11 the mean is 8, the distances add to 10, and the MAD is 10 ÷ 5 = 2.",
    },
    {
      q: "What does the MAD tell you?",
      a: "How far the values are from the mean on average. A small MAD means the data is tightly clustered; a large MAD means it is spread out.",
    },
    {
      q: "What is the difference between MAD and standard deviation?",
      a: "MAD averages the absolute distances from the mean. Standard deviation squares the distances, averages them (that's the variance) and takes the square root. Standard deviation weights outliers more heavily and is usually a little larger.",
    },
    {
      q: "Why do you use absolute value in the MAD?",
      a: "Deviations above and below the mean always cancel out and add to zero. Taking absolute values measures distance only, so they can't cancel.",
    },
    {
      q: "How do you find the variance?",
      a: "Square each value's deviation from the mean, add the squares, and divide by n (population) or n − 1 (sample). For 4, 7, 8, 10, 11 the squares add to 30, so the population variance is 6.",
    },
    {
      q: "Can the mean absolute deviation be zero?",
      a: "Only if every value is the same. Then every distance from the mean is zero, and so is the MAD.",
    },
  ],
  sources: [
    {
      label: "OpenStax Introductory Statistics 2e",
      url: "https://openstax.org/details/books/introductory-statistics-2e",
    },
    {
      label: "Average absolute deviation (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/Average_absolute_deviation",
    },
  ],
  related: ["how-to-find-mean-median-mode-range", "descriptive-statistics", "what-is-statistics"],
};
