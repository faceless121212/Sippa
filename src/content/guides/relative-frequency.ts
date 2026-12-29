import type { Guide } from "./types";

export const relativeFrequency: Guide = {
  slug: "relative-frequency",
  kind: "howto",
  title: "How to Find Relative Frequency (and Build a Frequency Table)",
  seoTitle: "How to Find Relative Frequency: Formula and Examples",
  description:
    "How to find frequency, relative frequency and cumulative relative frequency, how to pick a class width, and how relative frequency estimates probability.",
  keyword: "how to find relative frequency",
  keywords: [
    "how to find relative frequency",
    "relative frequency",
    "relative frequency formula",
    "how to find class width",
    "how to find frequency statistics",
    "cumulative relative frequency",
    "frequency table",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "A count tells you how many. A relative frequency tells you what fraction. Here is how to turn raw data into a frequency table, find relative and cumulative frequencies, and choose class widths that make sense.",
  body: String.raw`
## What is relative frequency?

**Relative frequency is how often something happens divided by the total number of observations: \( \text{relative frequency} = \frac{f}{n} \). It is a fraction, decimal or percentage, and all the relative frequencies in a table add up to 1.**

**Frequency** is just a count: how many times a value or category appears. Relative frequency turns that count into a share, which lets you compare groups of different sizes. "12 students chose Maths" means little on its own. "30% of the class chose Maths" can be compared with another class of any size.

\[ \text{relative frequency} = \frac{\text{frequency of the value}}{\text{total number of observations}} = \frac{f}{n} \]

## How to find relative frequency: step by step

1. **Count the frequency** of each value or category (use tally marks if you're doing it by hand).
2. **Add up all the frequencies** to get the total \(n\).
3. **Divide each frequency by \(n\).**
4. **Check:** the relative frequencies should add to 1 (or 100%), allowing for rounding.

### Worked example with categories

Forty students name their favourite subject:

| Subject | Frequency \(f\) | Relative frequency \(f/n\) | Percentage |
|---|---|---|---|
| Maths | 14 | \(14/40 = 0.35\) | 35% |
| Physics | 10 | \(10/40 = 0.25\) | 25% |
| Chemistry | 6 | \(6/40 = 0.15\) | 15% |
| Computer Science | 10 | \(10/40 = 0.25\) | 25% |
| **Total** | **40** | **1.00** | **100%** |

The check works: \(0.35 + 0.25 + 0.15 + 0.25 = 1\).

## Grouped data: how to find class width

When data are numbers spread over a wide range, listing every value is messy. Instead you group them into **classes** (also called bins or intervals) of equal width.

**How to find class width:**

1. **Find the range:** largest value − smallest value.
2. **Choose how many classes you want.** Five to ten is usual for small data sets.
3. **Divide the range by the number of classes, then round up** to a convenient number.

\[ \text{class width} \approx \frac{\text{largest} - \text{smallest}}{\text{number of classes}}, \text{ rounded up} \]

Always round **up**, even if the division gives 7.1. Rounding down can leave the largest value with no class to go in.

### Worked example with grouped data

Twenty students scored these marks out of 50 on a test:

\[ 12, 18, 22, 25, 27, 28, 30, 31, 33, 34, 35, 36, 38, 39, 40, 41, 43, 44, 46, 49 \]

- Range: \(49 - 12 = 37\).
- We want 5 classes: \(37 \div 5 = 7.4\), which rounds up to a **class width of 8**.
- Start the first class at the smallest value, 12. The classes are 12–19, 20–27, 28–35, 36–43 and 44–51.

Now count each class and divide by \(n = 20\):

| Class (marks) | Frequency | Relative frequency | Cumulative relative frequency |
|---|---|---|---|
| 12–19 | 2 | 0.10 | 0.10 |
| 20–27 | 3 | 0.15 | 0.25 |
| 28–35 | 6 | 0.30 | 0.55 |
| 36–43 | 6 | 0.30 | 0.85 |
| 44–51 | 3 | 0.15 | 1.00 |
| **Total** | **20** | **1.00** | |

Two quick checks: the frequencies add to 20, and the last cumulative relative frequency is exactly 1.

Classes must not overlap. If you write 12–20 and 20–28, a score of 20 belongs to both. Using whole-number limits like 12–19 and 20–27 avoids that. For continuous data you can write \(12 \le x < 20\).

## Cumulative relative frequency

**Cumulative relative frequency** is the running total of the relative frequencies. It tells you what fraction of the data falls at or below the end of each class.

From the table: 0.55 of students scored 35 or less, and 0.85 scored 43 or less. So \(1 - 0.85 = 0.15\), or 15%, scored 44 or more.

Plotted against the upper class limits, cumulative relative frequency gives an **ogive**, a rising curve you can read medians and percentiles from: the median is where the curve crosses 0.5.

## Relative frequency and probability

Relative frequency is also how you estimate probability from experiments. Flip a coin 200 times and get 108 heads: the relative frequency of heads is \(108/200 = 0.54\), so your **experimental probability** of heads is 0.54.

As the number of trials grows, relative frequency tends to settle close to the true probability. That's the **law of large numbers**. Ten flips can easily give 70% heads. Ten thousand flips will almost always be very close to 50%. So a relative frequency from many trials is a much better estimate than one from a few. See [what probability is](/guides/what-is-probability) for the theory side.

## Displaying relative frequencies

- A **bar chart** of relative frequencies suits categories.
- A **relative frequency histogram** suits grouped numbers: bars touch, and their heights are relative frequencies rather than counts. Its shape is the same as the ordinary histogram, only the axis changes. That makes it easy to compare data sets of different sizes on one chart.
- A **pie chart** shows each relative frequency as a share of 360°: Maths at 0.35 gets \(0.35 \times 360° = 126°\).

## Common mistakes

- **Dividing by the number of classes instead of the total count.** Divide by \(n\), the number of observations.
- **Rounding the class width down.** Always round up.
- **Overlapping classes.** Every value must belong to exactly one class.
- **Relative frequencies that don't add to 1.** A small rounding error (0.99 or 1.01) is fine; anything bigger means a counting mistake.
- **Treating a small sample's relative frequency as the true probability.**

## Practise it with an AI tutor

Building a table yourself is the quickest way to make this stick:

> Give me 25 random test scores. Ask me to choose a class width, build a frequency table with relative and cumulative relative frequencies, and check my table step by step.

> I'll tell you how many heads I got in 50 coin flips. Ask me for the relative frequency and whether it's evidence the coin is unfair.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*

Next, see [how to find the mean, median, mode and range](/guides/how-to-find-mean-median-mode-range) or [descriptive statistics](/guides/descriptive-statistics).
`,
  methodology:
    "Definitions follow OpenStax Introductory Statistics (frequency, relative frequency and cumulative relative frequency). Every table was recomputed in code to confirm counts and totals.",
  faq: [
    {
      q: "What is the formula for relative frequency?",
      a: "Relative frequency = frequency ÷ total number of observations (f/n). Multiply by 100 for a percentage.",
    },
    {
      q: "How do you find class width?",
      a: "Divide the range (largest minus smallest value) by the number of classes you want, then round up to a convenient number. For a range of 37 and 5 classes, 37 ÷ 5 = 7.4, so use 8.",
    },
    {
      q: "Do relative frequencies always add up to 1?",
      a: "Yes, across all categories or classes they add to exactly 1 (100%). Small differences like 0.99 come from rounding.",
    },
    {
      q: "What is cumulative relative frequency?",
      a: "The running total of relative frequencies. It shows the fraction of the data at or below each class, and the last value is always 1.",
    },
    {
      q: "Is relative frequency the same as probability?",
      a: "Not exactly. Relative frequency from an experiment estimates probability. With more trials it gets closer to the true probability (the law of large numbers).",
    },
    {
      q: "How do you find frequency in statistics?",
      a: "Count how many times each value or category appears in the data. Tally marks help when you count by hand.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Introductory Statistics, Frequency, Frequency Tables, and Levels of Measurement",
      url: "https://openstax.org/books/introductory-statistics-2e/pages/1-3-frequency-frequency-tables-and-levels-of-measurement",
    },
    {
      label: "Khan Academy: Displaying and comparing quantitative data",
      url: "https://www.khanacademy.org/math/statistics-probability/displaying-describing-data",
    },
  ],
  related: [
    "how-to-find-mean-median-mode-range",
    "descriptive-statistics",
    "what-is-probability",
    "what-is-statistics",
  ],
};
