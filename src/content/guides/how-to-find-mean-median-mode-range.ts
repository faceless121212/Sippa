import type { Guide } from "./types";

export const howToFindMeanMedianModeRange: Guide = {
  slug: "how-to-find-mean-median-mode-range",
  kind: "howto",
  title: "How to Find Mean, Median, Mode and Range (With Examples)",
  seoTitle: "How to Find Mean, Median, Mode and Range",
  description:
    "Step-by-step methods for the mean, median, mode and range, with worked examples, even-sized data sets, ties, frequency tables and the mistakes to avoid.",
  keyword: "how to find mean median mode and range",
  keywords: [
    "how to find mode",
    "how to find mode statistics",
    "how to find range in math",
    "how to find mean in math",
    "how to find the median",
    "mean median mode range",
    "how to find the mode of a data set",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "Four numbers that summarise a list: the mean (the average), the median (the middle), the mode (the most common) and the range (the spread). Here is how to find each one, with examples you can check by hand.",
  body: String.raw`
## Mean, median, mode and range in one minute

**To find the mean, add the values and divide by how many there are. To find the median, sort the values and take the middle one. The mode is the value that appears most often. The range is the largest value minus the smallest.**

| Measure | What it tells you | How to find it |
|---|---|---|
| Mean | The typical value if everything were shared out equally | Sum ÷ count |
| Median | The middle value | Sort, then take the middle |
| Mode | The most common value | Count how often each value appears |
| Range | How spread out the data are | Largest − smallest |

The mean, median and mode are **measures of central tendency** (where the middle of the data is). The range is a **measure of spread** (how far apart the values are). Together they give a quick picture of any data set.

We'll use one small data set for all four. Nine students scored these marks out of 10 on a quiz:

\[ 4,\ 8,\ 6,\ 5,\ 3,\ 8,\ 9,\ 5,\ 8 \]

## How to find the mean

The mean is what most people call the average.

1. **Add up all the values.**
2. **Count how many values there are.**
3. **Divide the total by the count.**

As a formula, with \(n\) values \(x_1, x_2, \dots, x_n\):

\[ \bar{x} = \frac{x_1 + x_2 + \cdots + x_n}{n} = \frac{\sum x}{n} \]

For the quiz marks:

\[ \sum x = 4 + 8 + 6 + 5 + 3 + 8 + 9 + 5 + 8 = 56 \]

\[ \bar{x} = \frac{56}{9} \approx 6.22 \]

The mean mark is about 6.2. Notice it doesn't have to be one of the values in the list, and it doesn't have to be a whole number.

**Check:** the mean must lie between the smallest and largest values (here 3 and 9). If your answer falls outside that, something went wrong.

## How to find the median

The median is the middle value once the data are in order.

1. **Sort the values from smallest to largest.**
2. **If there is an odd number of values, the median is the middle one.**
3. **If there is an even number, the median is the mean of the two middle values.**

A handy shortcut for the position: the median is the \(\frac{n+1}{2}\)th value.

Sorted quiz marks:

\[ 3,\ 4,\ 5,\ 5,\ \mathbf{6},\ 8,\ 8,\ 8,\ 9 \]

There are 9 values, so the median is the \(\frac{9+1}{2} = 5\)th value: **6**.

### When there's an even number of values

Take the four values \(2, 4, 7, 9\). The position is \(\frac{4+1}{2} = 2.5\), so the median sits halfway between the 2nd and 3rd values:

\[ \text{median} = \frac{4 + 7}{2} = 5.5 \]

The most common mistake with the median is forgetting to sort first. The middle of the *unsorted* quiz list is 3, which is wrong.

## How to find the mode

The mode is the value that appears most often.

1. **Count how many times each value appears.** Sorting first makes this easy, because equal values sit next to each other.
2. **The value with the highest count is the mode.**

In the sorted quiz marks, 8 appears three times, 5 appears twice, and everything else once. So the **mode is 8**.

### Two modes, many modes or none

- If two values tie for most common, the data set is **bimodal** and has two modes. In \(1, 2, 2, 3, 3, 4\), the modes are 2 and 3.
- More than two tied values is **multimodal**.
- If every value appears exactly once, there is **no mode**. Don't write 0: zero would be a value in the data.

The mode is the only one of the three averages that works for non-number data. If a class votes for its favourite subject and Physics gets the most votes, Physics is the mode. You can't take the mean of "Physics".

## How to find the range

The range measures spread.

1. **Find the largest value.**
2. **Find the smallest value.**
3. **Subtract: largest − smallest.**

\[ \text{range} = x_{\max} - x_{\min} \]

For the quiz marks, \(9 - 3 = 6\). The marks span 6 points.

The range is always zero or positive. A range of 0 means every value is the same. Because it depends only on the two most extreme values, one unusual result (an outlier) can make the range much bigger. That's why statisticians often prefer the [interquartile range or standard deviation](/guides/descriptive-statistics) for serious work.

## Finding the mean from a frequency table

Data often come already counted. Here is how many goals a team scored in each of 20 matches:

| Goals \(x\) | Matches \(f\) | \(f \times x\) |
|---|---|---|
| 0 | 3 | 0 |
| 1 | 7 | 7 |
| 2 | 6 | 12 |
| 3 | 4 | 12 |
| **Total** | **20** | **31** |

- **Mean:** multiply each value by its frequency, add, then divide by the total frequency: \(\bar{x} = \frac{\sum fx}{\sum f} = \frac{31}{20} = 1.55\) goals per match.
- **Mode:** the value with the highest frequency, here 1 goal (7 matches).
- **Median:** with 20 values, the median is halfway between the 10th and 11th. The first 3 matches are 0s and the next 7 are 1s, so positions 4 to 10 are 1s and position 11 is a 2. The median is \(\frac{1 + 2}{2} = 1.5\).
- **Range:** \(3 - 0 = 3\).

A common slip is dividing by the number of rows (4) instead of the number of matches (20).

## Which average should you use?

| Situation | Best choice | Why |
|---|---|---|
| Symmetric data, no outliers | Mean | Uses every value |
| Data with outliers or a long tail (house prices, salaries) | Median | Not dragged by extreme values |
| Categories or "most popular" questions | Mode | The only one that works for categories |

Here is why outliers matter. Five people earn £20k, £22k, £25k, £27k and £300k. The mean is £78.8k, which describes nobody. The median, £25k, is far more typical. That's why news reports on income and house prices usually quote medians.

## Common mistakes

- **Not sorting before finding the median.**
- **Forgetting repeated values.** If 8 appears three times, it goes in the sum three times.
- **Saying the mode is 0 when there isn't one.**
- **Range as "smallest to largest" instead of a subtraction.** The range of 3 to 9 is the single number 6.
- **Rounding too early.** Keep the full value of the mean until the end.

## Practise it with an AI tutor

These four ideas stick fastest when you work out a few sets yourself and explain your choices. Try prompts like:

> Give me a data set of 10 numbers with one outlier. Ask me for the mean, median, mode and range, then ask which average describes it best and why.

> Make up a frequency table and let me find the mean. Don't tell me the answer until I've shown my working.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*

For the next step, read [descriptive statistics](/guides/descriptive-statistics), [what statistics is](/guides/what-is-statistics) and [how to find relative frequency](/guides/relative-frequency).
`,
  methodology:
    "Definitions follow standard introductory statistics texts (OpenStax Introductory Statistics). Every worked example was recomputed by hand and in code.",
  faq: [
    {
      q: "How do you find the mode?",
      a: "Count how many times each value appears; the mode is the value with the highest count. If two values tie, both are modes. If every value appears once, there is no mode.",
    },
    {
      q: "How do you find the range in math?",
      a: "Subtract the smallest value from the largest. For 3, 4, 5, 8 and 9 the range is 9 − 3 = 6.",
    },
    {
      q: "How do you find the median with an even number of values?",
      a: "Sort the values and take the mean of the two middle ones. For 2, 4, 7, 9 the median is (4 + 7) ÷ 2 = 5.5.",
    },
    {
      q: "What is the difference between mean and median?",
      a: "The mean adds everything and divides by the count, so extreme values pull it. The median is the middle value of the sorted list, so it ignores how extreme the ends are.",
    },
    {
      q: "Can a data set have more than one mode?",
      a: "Yes. Two modes is bimodal, more than two is multimodal. A set where every value appears once has no mode.",
    },
    {
      q: "Can the mean be a decimal if all the data are whole numbers?",
      a: "Yes. The mean of 1 and 2 is 1.5. Only the mode must be one of the values in the list.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Introductory Statistics",
      url: "https://openstax.org/details/books/introductory-statistics-2e",
    },
    {
      label: "Khan Academy: Summarizing quantitative data",
      url: "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data",
    },
  ],
  related: ["descriptive-statistics", "relative-frequency", "what-is-statistics", "how-to-find-z-score"],
};
