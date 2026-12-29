import type { Guide } from "./types";

export const descriptiveStatistics: Guide = {
  slug: "descriptive-statistics",
  kind: "explainer",
  title: "What Is Descriptive Statistics? Mean, Median, Spread and More",
  seoTitle: "What Is Descriptive Statistics? Measures and Examples",
  description:
    "What descriptive statistics are: mean, median, mode, range, variance and standard deviation, with a worked example and the mistakes to avoid.",
  keyword: "what is descriptive statistics",
  keywords: [
    "what is descriptive statistics",
    "descriptive statistics",
    "descriptive statistics examples",
    "measures of central tendency",
    "measures of spread",
    "descriptive vs inferential statistics",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Descriptive statistics turn a pile of numbers into a few that you can actually understand: where the data sit, how spread out they are, and what shape they make.",
  body: String.raw`
## What is descriptive statistics?

**Descriptive statistics are numbers and charts that summarise a set of data: its centre (like the mean or median), its spread (like the range or standard deviation) and its shape, without drawing conclusions beyond the data themselves.**

If you've ever worked out a class average or looked at a bar chart, you've used descriptive statistics. They're the first step in any analysis: before you test anything, you need to see what your data look like.

## Descriptive vs inferential statistics

The difference is about how far you reach.

- **Descriptive statistics** describe the data in front of you. "The 30 students in this class averaged 72%" is descriptive.
- **Inferential statistics** use a sample to say something about a bigger population, with a margin of error. "Students nationally probably average between 68% and 74%" is inferential.

Descriptive statistics make no claim about anyone outside the data. For the inferential side, see [what statistics is](/guides/what-is-statistics) and the [null hypothesis](/guides/null-hypothesis).

## Measures of centre (central tendency)

These answer "what's a typical value?"

- **Mean**: add everything up and divide by how many values there are. For values \(x_1, \dots, x_n\):

\[ \bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i \]

- **Median**: the middle value when the data are sorted. With an even number of values, it's the average of the two middle ones.
- **Mode**: the most common value. A data set can have one mode, several, or none.

## Measures of spread (variability)

Two data sets can share a mean and still look nothing alike. Spread tells them apart.

- **Range**: largest value minus smallest. Simple, but sensitive to one extreme value.
- **Interquartile range (IQR)**: the spread of the middle 50%, from the first quartile (\(Q_1\)) to the third (\(Q_3\)).
- **Variance**: the average squared distance from the mean. For a sample:

\[ s^2 = \frac{1}{n-1}\sum_{i=1}^{n}(x_i - \bar{x})^2 \]

- **Standard deviation**: the square root of the variance, \(s = \sqrt{s^2}\). It's in the same units as the data, which makes it the most useful single measure of spread.

Why divide by \(n - 1\) rather than \(n\)? A sample tends to sit closer to its own mean than to the true population mean, so dividing by \(n-1\) corrects the underestimate. If your data *are* the whole population, divide by \(n\).

## Worked example: seven quiz scores

Seven students score (out of 12): **4, 7, 7, 8, 9, 10, 11**.

**Mean.** The total is \(4 + 7 + 7 + 8 + 9 + 10 + 11 = 56\), so

\[ \bar{x} = \frac{56}{7} = 8 \]

**Median.** The values are already sorted. The 4th of 7 is the middle: **8**.

**Mode.** 7 appears twice, everything else once: **7**.

**Range.** \(11 - 4 = 7\).

**Variance.** Distances from the mean: \(-4, -1, -1, 0, 1, 2, 3\). Squared: \(16, 1, 1, 0, 1, 4, 9\), which add to 32. So

\[ s^2 = \frac{32}{7 - 1} \approx 5.33 \qquad s = \sqrt{5.33} \approx 2.31 \]

A typical score sits about 2.3 points from the average of 8.

**What an outlier does.** Suppose an eighth value of 40 sneaks in by mistake. The mean jumps to \(96/8 = 12\), higher than every real score, while the median only moves from 8 to 8.5. That's why the median is called **robust** and why it's preferred for skewed data like incomes or house prices.

## Shape: skew and the normal curve

- In a **symmetric** distribution, the mean and median are close together. The bell-shaped **normal distribution** is the famous example.
- In a **right-skewed** distribution there's a long tail of high values (incomes, waiting times), and the mean is pulled above the median.
- In a **left-skewed** distribution the tail is on the low side, and the mean falls below the median.

For roughly normal data, about 68% of values fall within one standard deviation of the mean and about 95% within two.

## Charts that describe data

- **Histograms** show the shape of numerical data.
- **Box plots** show the median, quartiles and outliers at a glance.
- **Bar charts** compare categories.
- **Scatter plots** show how two numerical variables move together.

Always plot your data before trusting a summary. Very different data sets can share the same mean and standard deviation.

## Common mistakes

- **Using the mean for skewed data.** Report the median (and IQR) when there are big outliers.
- **Mixing sample and population formulas.** Divide by \(n-1\) for a sample's variance, \(n\) for a full population.
- **Forgetting units.** Variance is in squared units (points²); standard deviation is back in points.
- **Averaging categories.** You can count how many people chose each colour, but you can't average colours.
- **Reading too much into small samples.** Seven scores describe seven students, nothing more.

## A short history

Summaries like the average are ancient, but systematic descriptive statistics grew in the 1600s and 1700s from "political arithmetic": counting births, deaths and trade. Carl Friedrich Gauss's work on measurement errors around 1800 made the normal curve central to science, and Karl Pearson named the "standard deviation" in the 1890s. You can ask Gauss about his famous curve among our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> Give me a list of 8 numbers with one outlier. Ask me to find the mean, median and standard deviation, then explain which measure of centre I should report and why.

> Describe a real data set (like house prices in a city) and ask me whether it's likely skewed, which way, and what that means for the mean vs the median.

> Check my standard deviation calculation step by step and point out exactly where I went wrong.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard definitions in OpenStax Introductory Statistics and the NIST/SEMATECH e-Handbook. Every number in the worked example was recomputed with Python's statistics module.",
  faq: [
    {
      q: "What is descriptive statistics in simple terms?",
      a: "It's the set of numbers and charts that summarise data: where values cluster (mean, median, mode), how spread out they are (range, standard deviation) and the shape of the distribution.",
    },
    {
      q: "What are the 3 main types of descriptive statistics?",
      a: "Measures of central tendency (mean, median, mode), measures of spread or variability (range, IQR, variance, standard deviation), and measures of distribution shape (skewness, frequency distributions).",
    },
    {
      q: "What is the difference between descriptive and inferential statistics?",
      a: "Descriptive statistics summarise the data you have. Inferential statistics use a sample to draw conclusions about a larger population, with a measure of uncertainty such as a confidence interval.",
    },
    {
      q: "When should I use the median instead of the mean?",
      a: "When the data are skewed or have outliers, such as incomes or house prices. The median isn't pulled around by extreme values the way the mean is.",
    },
    {
      q: "Why is standard deviation important?",
      a: "It tells you how spread out values are around the mean, in the same units as the data. A small standard deviation means values are tightly clustered; a large one means they vary a lot.",
    },
    {
      q: "Is a histogram descriptive statistics?",
      a: "Yes. Histograms, box plots and bar charts are graphical descriptive statistics: they summarise data visually without making claims beyond it.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Introductory Statistics",
      url: "https://openstax.org/details/books/introductory-statistics-2e",
    },
    {
      label: "NIST/SEMATECH e-Handbook: Exploratory Data Analysis",
      url: "https://www.itl.nist.gov/div898/handbook/",
    },
    {
      label: "Khan Academy: Statistics and probability",
      url: "https://www.khanacademy.org/math/statistics-probability",
    },
  ],
  related: [
    "what-is-statistics",
    "how-to-find-mean-median-mode-range",
    "how-to-find-z-score",
    "null-hypothesis",
    "is-statistics-hard",
  ],
};
