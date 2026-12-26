import type { Guide } from "./types";

export const whatIsStatistics: Guide = {
  slug: "what-is-statistics",
  kind: "explainer",
  title: "What Is Statistics? A Plain-English Guide",
  seoTitle: "What Is Statistics? Definition, Types and Examples",
  description:
    "What statistics is, the difference between descriptive and inferential statistics, populations vs samples, and a worked polling example explained simply.",
  keyword: "what is statistics",
  keywords: [
    "what is statistics",
    "statistics definition",
    "what is statistics in math",
    "types of statistics",
    "descriptive vs inferential statistics",
    "population vs sample",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Statistics is how we learn from data when we can't measure everything. It powers election polls, medical trials, sports analytics and every A/B test on the apps you use.",
  body: String.raw`
## What is statistics?

**Statistics is the science of collecting, summarising and interpreting data, and of drawing conclusions about a large group from a smaller sample while measuring how uncertain those conclusions are.**

Mathematics deals in certainty: \(2 + 2 = 4\) every time. Statistics deals with the messy real world, where measurements vary, samples differ and you almost never get to see everything. Its superpower is putting a number on that uncertainty.

## Why statistics matters

You meet statistics every day, often without noticing:

- A poll says a candidate has 42% support, "plus or minus 3 points".
- A vaccine trial reports that a treatment cut infections by a certain percentage.
- A weather app shows a 70% chance of rain.
- A streaming service tests two versions of its home page to see which keeps people watching.

In each case someone measured a slice of reality and used statistics to say something about the whole, along with how confident they are.

## The two branches: descriptive and inferential

**Descriptive statistics** summarise data you already have. Averages, percentages, ranges and charts are all descriptive. "The average score in this class was 72" describes those students and claims nothing beyond them. Our guide to [descriptive statistics](/guides/descriptive-statistics) covers the main measures.

**Inferential statistics** use a sample to draw conclusions about a larger group. "Based on 1,000 voters, between 39% and 45% of all voters support the candidate" is an inference. It goes beyond the data and comes with a margin of error. Hypothesis tests, confidence intervals and regression all live here; the [null hypothesis](/guides/null-hypothesis) is a good place to start.

## Population vs sample

These two words are the foundation of statistics.

- The **population** is the whole group you care about: every voter in a country, every light bulb a factory makes.
- A **sample** is the part you actually measure.

Numbers that describe a population are **parameters** (usually Greek letters, like \(\mu\) for the true mean). Numbers calculated from a sample are **statistics** (like \(\bar{x}\) for the sample mean). The whole game is using statistics to estimate parameters.

A sample is only useful if it's **representative**. The best protection is **random sampling**, where every member of the population has a known chance of being picked. A poll of only your friends tells you about your friends.

## Types of data

- **Categorical (qualitative)** data are labels: eye colour, favourite subject, yes or no.
- **Numerical (quantitative)** data are numbers. They can be **discrete** (counts, like number of siblings) or **continuous** (measurements, like height).

The type of data decides which summaries and tests make sense. You can average heights, but not eye colours.

## Worked example: reading a poll

A poll asks 1,000 randomly chosen voters whether they support a policy, and 420 say yes. What can we say about all voters?

**Step 1: the sample proportion.**

\[ \hat{p} = \frac{420}{1000} = 0.42 \]

**Step 2: the standard error**, which measures how much \(\hat{p}\) would wobble from sample to sample:

\[ SE = \sqrt{\frac{\hat{p}(1-\hat{p})}{n}} = \sqrt{\frac{0.42 \times 0.58}{1000}} \approx 0.0156 \]

**Step 3: the margin of error** at 95% confidence multiplies by 1.96:

\[ 1.96 \times 0.0156 \approx 0.031 \]

**Step 4: the confidence interval.**

\[ 0.42 \pm 0.031 \;\Rightarrow\; 38.9\% \text{ to } 45.1\% \]

So the headline "42% support, plus or minus 3 points" is exactly this calculation. The interval describes our method: if we repeated the poll many times, about 95% of intervals built this way would contain the true value.

Notice what drives the margin: the sample size \(n\) sits under a square root. To halve the margin of error you need four times as many people.

## Common mistakes

- **Correlation is not causation.** Ice-cream sales and drownings rise together because both go up in summer, not because one causes the other.
- **Biased samples.** A huge sample that isn't random can be worse than a small one that is. Online polls where people choose to respond are a classic trap.
- **Ignoring the margin of error.** If two candidates are at 48% and 46% with a margin of 3 points, the race is too close to call.
- **Averages hiding spread.** An average income can be dragged up by a few billionaires. The median often tells you more.
- **Treating a percentage change as a percentage point change.** Going from 10% to 15% is a rise of 5 percentage points, but a 50% increase.

## A short history

The word "statistics" comes from "state": early statistics were facts about countries, like population and trade. In 1662 John Graunt analysed London's death records to estimate the city's population. The mathematics of probability, developed by Blaise Pascal and Pierre de Fermat in the 1650s, gave the field its engine. Carl Friedrich Gauss and Pierre-Simon Laplace developed the normal distribution and the method of least squares around 1800. In the 20th century Ronald Fisher, Karl Pearson and others built modern inferential statistics. You can talk with Pascal and Gauss among our [Math tutors](/app/explore?tag=Mathematics).

## How to learn statistics

Start with descriptive statistics and lots of real data, then move to probability, sampling distributions, and finally hypothesis tests and regression. Doing small analyses yourself, in a spreadsheet or Python, beats memorising formulas. For an honest look at what's tricky, see [is statistics hard?](/guides/is-statistics-hard)

## Practise it with an AI tutor

> Give me a real-sounding news headline with a statistic in it. Ask me what population, sample and margin of error are involved, and correct my answers.

> Explain the difference between descriptive and inferential statistics, then give me five statements and ask me to classify each.

> Walk me through calculating a margin of error, but make me do each step before you show the next one.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard introductory statistics definitions (OpenStax Introductory Statistics, NIST/SEMATECH e-Handbook). The polling example was recalculated in Python.",
  faq: [
    {
      q: "What is statistics in simple words?",
      a: "Statistics is the study of how to collect, summarise and interpret data, and how to use a sample to draw conclusions about a larger group while measuring the uncertainty.",
    },
    {
      q: "What are the two main types of statistics?",
      a: "Descriptive statistics summarise data you have (averages, percentages, charts). Inferential statistics use a sample to draw conclusions about a whole population, with a margin of error.",
    },
    {
      q: "What is the difference between a population and a sample?",
      a: "The population is the entire group you want to know about. A sample is the subset you actually measure. Good samples are chosen randomly so they represent the population.",
    },
    {
      q: "Is statistics a branch of math?",
      a: "Statistics uses a lot of mathematics, especially probability, but it's often treated as its own discipline because it focuses on data, uncertainty and real-world interpretation.",
    },
    {
      q: "What is a statistic vs a parameter?",
      a: "A parameter describes a whole population (like the true average height of all adults). A statistic is calculated from a sample and used to estimate the parameter.",
    },
    {
      q: "Why is statistics important?",
      a: "It lets us make decisions from incomplete information: testing medicines, forecasting weather, running polls, improving products and judging whether a result could be due to chance.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Introductory Statistics",
      url: "https://openstax.org/details/books/introductory-statistics-2e",
    },
    {
      label: "NIST/SEMATECH e-Handbook of Statistical Methods",
      url: "https://www.itl.nist.gov/div898/handbook/",
    },
    { label: "Britannica: Statistics", url: "https://www.britannica.com/science/statistics" },
  ],
  related: ["descriptive-statistics", "null-hypothesis", "is-statistics-hard"],
};
