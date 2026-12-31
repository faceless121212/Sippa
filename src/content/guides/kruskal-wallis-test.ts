import type { Guide } from "./types";

export const kruskalWallisTest: Guide = {
  slug: "kruskal-wallis-test",
  kind: "howto",
  title: "The Kruskal–Wallis Test: When to Use It and How to Do It by Hand",
  seoTitle: "Kruskal–Wallis Test: Explained With a Worked Example",
  description:
    "The Kruskal–Wallis test compares three or more groups using ranks. When to use it instead of ANOVA, how to rank data with ties, and how to calculate H.",
  keyword: "kruskal wallis test",
  keywords: [
    "kruskal wallis test",
    "kruskal wallis h test",
    "kruskal wallis vs anova",
    "kruskal wallis example",
    "how to calculate kruskal wallis",
    "non parametric anova",
    "kruskal wallis post hoc",
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  dek: "The Kruskal–Wallis test is what you reach for when ANOVA's assumptions fall apart: skewed data, a wild outlier, or answers on a 1–5 scale. It throws away the raw numbers, ranks everything, and asks whether one group keeps landing near the top or bottom.",
  body: String.raw`
## The short answer

**The Kruskal–Wallis test checks whether three or more independent groups come from the same distribution. Instead of using the raw values, it ranks all the data from smallest to largest and compares the average rank in each group. If one group's ranks are consistently high or low, the test statistic \(H\) gets large and the p-value gets small.**

It's often called the non-parametric version of [one-way ANOVA](/guides/anova-explained), or "ANOVA on ranks". You use it when your data aren't normal enough for ANOVA, or when the data are ranks or ratings to begin with.

## When to use Kruskal–Wallis instead of ANOVA

Use it when you have **three or more independent groups** and any of these is true:

- **The data are badly skewed or have an outlier.** Reaction times, incomes and waiting times are classic examples: most values are bunched up, with a long tail.
- **The data are ordinal.** Ratings like "strongly disagree" to "strongly agree", or pain on a 0–10 scale, have an order but the gaps between them aren't equal.
- **The groups are small** and you can't reasonably check normality.

If the same people appear in every group (before, during and after, say), the groups aren't independent. Use the **Friedman test** instead. For exactly two groups, the **Mann–Whitney U test** is the usual choice; Kruskal–Wallis is its extension to more groups.

## Why ranks help: an example where ANOVA misses the point

Fifteen students each solve the same logic puzzle while listening to one of three things. Here's how many seconds each took:

| No music | Lo-fi beats | Songs with lyrics |
|---|---|---|
| 14 | 12 | 30 |
| 22 | 15 | 26 |
| 18 | 11 | 22 |
| 95 | 16 | 40 |
| 25 | 13 | 33 |

One student in the no-music group took 95 seconds. Maybe they got distracted, maybe they misread the puzzle. That single value drags the no-music mean up to 34.8 seconds, even though the median is 22.

Run a one-way ANOVA on these numbers and you get \(F \approx 1.58\) and \(p \approx 0.25\): "no evidence of a difference". The outlier blows up the within-group variance and drowns the signal. Yet look at the table: every lo-fi time is faster than every lyrics time. Something is going on.

Kruskal–Wallis doesn't care that 95 is *much* bigger than 25. It only cares that it's the biggest. Let's do it by hand.

## How to do the Kruskal–Wallis test by hand

### Step 1: write the hypotheses

- \(H_0\): all three groups come from the same distribution (puzzle times don't depend on the music).
- \(H_1\): at least one group tends to have higher or lower values than the others.

### Step 2: rank all 15 values together

Put every time in one list, smallest first, and number them 1 to 15. When two values tie, give each the **average** of the ranks they would have taken.

| Time | 11 | 12 | 13 | 14 | 15 | 16 | 18 | 22 | 22 | 25 | 26 | 30 | 33 | 40 | 95 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Rank | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8.5 | 8.5 | 10 | 11 | 12 | 13 | 14 | 15 |

The two 22s (one from no music, one from lyrics) would have been ranks 8 and 9, so each gets 8.5. Notice that 95 just gets rank 15. Its huge size no longer matters.

### Step 3: add up the ranks in each group

- **No music:** 14, 22, 18, 95, 25 → ranks \(4 + 8.5 + 7 + 15 + 10 = 44.5\)
- **Lo-fi:** 12, 15, 11, 16, 13 → ranks \(2 + 5 + 1 + 6 + 3 = 17\)
- **Lyrics:** 30, 26, 22, 40, 33 → ranks \(12 + 11 + 8.5 + 14 + 13 = 58.5\)

Quick check: all the ranks should add to \(N(N+1)/2 = 15 \times 16 / 2 = 120\). And \(44.5 + 17 + 58.5 = 120\). Good.

The mean ranks are 8.9, 3.4 and 11.7. If the music made no difference, each group's mean rank would hover around the overall average of 8.

### Step 4: calculate H

\[ H = \frac{12}{N(N+1)} \sum \frac{R_i^2}{n_i} - 3(N+1) \]

where \(N = 15\) is the total number of values, \(R_i\) is each group's rank sum and \(n_i = 5\) is each group's size.

\[ \sum \frac{R_i^2}{n_i} = \frac{44.5^2 + 17^2 + 58.5^2}{5} = \frac{1980.25 + 289 + 3422.25}{5} = 1138.3 \]

\[ H = \frac{12}{15 \times 16}(1138.3) - 3(16) = 0.05 \times 1138.3 - 48 \approx 8.92 \]

### Step 5: correct for ties (optional, small)

Ties make \(H\) slightly too small, so software divides by a correction factor. For each set of \(t\) tied values, compute \(t^3 - t\). We have one pair, so \(2^3 - 2 = 6\):

\[ H_{\text{corrected}} = \frac{H}{1 - \frac{6}{15^3 - 15}} = \frac{8.915}{0.9982} \approx 8.93 \]

With only one tie the change is tiny. With lots of ties (common with 1–5 ratings), it can matter.

### Step 6: find the p-value

\(H\) roughly follows a chi-square distribution with \(k - 1\) degrees of freedom, where \(k\) is the number of groups. Here \(df = 2\). The 5% critical value for chi-square with 2 df is 5.99, and \(8.93 > 5.99\).

The p-value is about **0.012**. We reject \(H_0\): the kind of music made a difference to puzzle times. Same data, opposite conclusion to ANOVA, because one outlier no longer controls the result.

A note of honesty: with only 5 values per group, the chi-square approximation is a bit rough. Software can give an exact p-value for small samples, and many textbooks say to use exact tables when any group has fewer than 5. Here the evidence is strong enough that both agree.

## Which groups differ? Dunn's post-hoc test

Like ANOVA, a significant Kruskal–Wallis result only says that *at least one* group stands out. It doesn't say which.

The standard follow-up is **Dunn's test**. It compares each pair of groups using their mean ranks, then adjusts the p-values (often with a Bonferroni correction) so that running three comparisons doesn't inflate the false-alarm rate. In this example you'd expect the lo-fi vs lyrics comparison to be the clearest difference, since their mean ranks (3.4 and 11.7) are furthest apart.

## Does Kruskal–Wallis test medians?

You'll often read that it "tests whether the medians are equal". That's only true if the groups have **similar shaped distributions**, just shifted up or down. Strictly, it tests whether values from one group tend to be larger than values from another. If one group is tightly bunched and another is widely spread, you can get a significant result even with equal medians.

The safe way to report it: "puzzle times differed between music conditions", then give the medians so readers can see the direction.

## How to run it in software

- **Python:** \(\texttt{scipy.stats.kruskal(a, b, c)}\) returns \(H\) (tie-corrected) and the p-value.
- **R:** kruskal.test(time ~ group).
- **SPSS:** Analyze → Nonparametric Tests → Independent Samples.
- **Excel:** there's no built-in function. Rank with \(\texttt{RANK.AVG}\), sum the ranks per group, compute \(H\) with the formula above, then use \(\texttt{CHISQ.DIST.RT(H, k-1)}\) for the p-value.

## Common mistakes

- **Ranking each group separately.** Rank all values together, then split them back into groups.
- **Giving tied values different ranks.** Ties share the average rank.
- **Using it on related samples.** Same people in each group means Friedman, not Kruskal–Wallis.
- **Reporting means.** You've analysed ranks, so report medians (and ideally the mean ranks).

## Where the name comes from

The test is named after William Kruskal and W. Allen Wallis, who published it in 1952 in the *Journal of the American Statistical Association*.

## Practise it with an AI tutor

Ranking with ties is fiddly the first few times. Try:

> Give me three small groups of skewed data with at least one tie. Let me rank them and compute H step by step, and check my rank sums.

> I ran an ANOVA and a Kruskal–Wallis on the same data and got different answers. Here are my numbers: explain why.

You can practise statistics like this with Gauss or Pascal among our [Math tutors](/app/explore?tag=Mathematics).

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Studied the top-ranking explanations (UVA Library, numiqo, Laerd Statistics) and the original method as summarised on Wikipedia. The worked example's ranks, H, tie correction, ANOVA comparison and chi-square p-values were all computed in code.",
  faq: [
    {
      q: "What is a Kruskal–Wallis test used for?",
      a: "Comparing three or more independent groups when the data are skewed, have outliers, or are ordinal (like ratings). It ranks all the values and checks whether one group's ranks are consistently higher or lower.",
    },
    {
      q: "What is the difference between ANOVA and Kruskal–Wallis?",
      a: "ANOVA compares group means using the raw values and assumes roughly normal data. Kruskal–Wallis compares ranks, so it doesn't need normal data and isn't thrown off by outliers. ANOVA has more power when its assumptions hold.",
    },
    {
      q: "Is Kruskal–Wallis the same as the Mann–Whitney U test?",
      a: "It's the extension of it. Mann–Whitney compares two independent groups using ranks; Kruskal–Wallis does the same for three or more. With exactly two groups they give the same p-value.",
    },
    {
      q: "Can Excel do a Kruskal–Wallis test?",
      a: "Not with a single built-in function. Rank all values with RANK.AVG, sum the ranks per group, calculate H with the formula, and get the p-value with CHISQ.DIST.RT(H, k−1).",
    },
    {
      q: "What does a significant Kruskal–Wallis result mean?",
      a: "That at least one group tends to have higher or lower values than the others. It doesn't say which group; run Dunn's post-hoc test for the pairwise comparisons.",
    },
    {
      q: "What sample size do you need for Kruskal–Wallis?",
      a: "The chi-square approximation works well when each group has at least 5 values. With smaller groups, use exact p-values from software or published tables.",
    },
  ],
  sources: [
    {
      label: "UVA Library: Getting Started with the Kruskal-Wallis Test",
      url: "https://library.virginia.edu/data/articles/getting-started-with-the-kruskal-wallis-test",
    },
    {
      label: "Wikipedia: Kruskal–Wallis test",
      url: "https://en.wikipedia.org/wiki/Kruskal%E2%80%93Wallis_test",
    },
    {
      label: "Laerd Statistics: Kruskal-Wallis H Test",
      url: "https://statistics.laerd.com/spss-tutorials/kruskal-wallis-h-test-using-spss-statistics.php",
    },
  ],
  related: [
    "anova-explained",
    "how-to-find-p-value",
    "null-hypothesis",
    "how-to-find-mean-median-mode-range",
  ],
};
