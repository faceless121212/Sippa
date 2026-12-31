import type { Guide } from "./types";

export const anovaExplained: Guide = {
  slug: "anova-explained",
  kind: "explainer",
  title: "ANOVA Explained: One-Way ANOVA With a Worked Example",
  seoTitle: "ANOVA Explained: One-Way ANOVA, Step by Step",
  description:
    "What ANOVA is, why you can't just run three t-tests, and a full one-way ANOVA worked by hand: sums of squares, the F-ratio, the p-value and what it means.",
  keyword: "anova explained",
  keywords: [
    "anova explained",
    "what is anova",
    "one way anova",
    "anova example",
    "how to calculate anova",
    "anova f statistic",
    "anova vs t test",
    "anova assumptions",
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  dek: "ANOVA asks one question: are these group averages further apart than the noise inside each group would explain? Here's the idea in plain words, then a complete one-way ANOVA worked by hand, number by number.",
  body: String.raw`
## What ANOVA does, in one paragraph

**ANOVA (analysis of variance) tests whether three or more group means are really different, or whether the gaps between them could just be chance. It does this by comparing two kinds of spread: how far the group averages sit from each other, and how much the individual values wobble inside each group. If the first is much bigger than the second, the groups probably differ.**

That ratio is called \(F\). A big \(F\) means the groups are pulling apart. An \(F\) near 1 means the differences between groups look like ordinary noise.

The name confuses people, because you're testing means, not variances. The trick is that you test the means *by* comparing variances. Keep that sentence in your head and the rest of this page will make sense.

## Why not just run three t-tests?

Say you're comparing three study methods. A t-test compares two groups, so it's tempting to run three of them: A vs B, A vs C, B vs C.

The problem is that every test at \(\alpha = 0.05\) has a 5% chance of a false alarm. Run three and the chance that at least one goes off by luck is

\[ 1 - 0.95^3 \approx 0.143 \]

That's about 14%, not 5%. With five groups you'd need 10 pairwise tests, and the false-alarm chance climbs to about 40%. With ten groups (45 tests) it's around 90%: you'd almost certainly "find" something.

ANOVA avoids this by asking one overall question first. Only if that comes back significant do you go hunting for which pairs differ, using a post-hoc test built to keep the error rate at 5%.

## The worked example: three ways to revise

Fifteen students revise for the same 20-mark quiz. Five reread their notes, five use flashcards, five do practice questions. Here are their scores:

| Rereading | Flashcards | Practice questions |
|---|---|---|
| 11 | 14 | 16 |
| 13 | 15 | 18 |
| 12 | 13 | 15 |
| 10 | 16 | 17 |
| 14 | 12 | 19 |
| **mean 12** | **mean 14** | **mean 17** |

The **grand mean** (all 15 scores together) is \(215 \div 15 \approx 14.33\).

The hypotheses:

- \(H_0\): all three methods have the same population mean, \(\mu_1 = \mu_2 = \mu_3\).
- \(H_1\): at least one mean is different.

Notice \(H_1\) doesn't say *which* one. That matters later.

### Step 1: the between-groups sum of squares (SSB)

This measures how far each group mean sits from the grand mean, weighted by the group size \(n = 5\):

\[ SS_B = \sum n_i(\bar{x}_i - \bar{x})^2 \]

\[ SS_B = 5(12 - 14.33)^2 + 5(14 - 14.33)^2 + 5(17 - 14.33)^2 \]

\[ SS_B = 5(5.44) + 5(0.11) + 5(7.11) \approx 63.33 \]

### Step 2: the within-groups sum of squares (SSW)

This measures the wobble inside each group: every score's distance from *its own* group mean, squared and added up.

- Rereading (mean 12): deviations \(-1, 1, 0, -2, 2\), squares add to 10.
- Flashcards (mean 14): deviations \(0, 1, -1, 2, -2\), squares add to 10.
- Practice questions (mean 17): deviations \(-1, 1, -2, 0, 2\), squares add to 10.

\[ SS_W = 10 + 10 + 10 = 30 \]

### Step 3: degrees of freedom

With \(k = 3\) groups and \(N = 15\) scores:

\[ df_B = k - 1 = 2 \qquad df_W = N - k = 12 \]

### Step 4: mean squares and the F-ratio

A mean square is a sum of squares divided by its degrees of freedom, so it's an average amount of spread:

\[ MS_B = \frac{63.33}{2} \approx 31.67 \qquad MS_W = \frac{30}{12} = 2.5 \]

\[ F = \frac{MS_B}{MS_W} = \frac{31.67}{2.5} \approx 12.67 \]

The spread between the method averages is about 12.7 times bigger than the spread you'd expect from student-to-student noise alone.

### Step 5: the p-value

Compare \(F = 12.67\) with the F-distribution on 2 and 12 degrees of freedom. The 5% critical value is about 3.89, and we're way past it. The exact p-value is

\[ p \approx 0.0011 \]

So if the three methods were truly equal, results this lopsided would turn up about 1 time in 900. We reject \(H_0\). (If p-values still feel slippery, our guide on [how to find the p-value](/guides/how-to-find-p-value) walks through the logic, and [the null hypothesis](/guides/null-hypothesis) covers what "reject" really means.)

### The ANOVA table

Software prints all of that in one table. Now you know where every number comes from:

| Source | SS | df | MS | F | p |
|---|---|---|---|---|---|
| Between groups | 63.33 | 2 | 31.67 | 12.67 | 0.0011 |
| Within groups | 30.00 | 12 | 2.50 | | |
| Total | 93.33 | 14 | | | |

A handy check: \(SS_B + SS_W\) always equals the total sum of squares. Here \(63.33 + 30 = 93.33\).

## What a significant ANOVA does *not* tell you

ANOVA said "at least one method differs". It did not say practice questions beat flashcards, or that flashcards beat rereading. Looking at the means, practice questions seem to win, but that's a guess until you test the pairs.

That's the job of a **post-hoc test**. Tukey's HSD is the usual choice when group variances are similar. It compares every pair while keeping the overall false-alarm rate at 5%, which is exactly the problem the three t-tests had.

It also doesn't tell you how *big* the effect is. For that, use **eta squared**:

\[ \eta^2 = \frac{SS_B}{SS_{total}} = \frac{63.33}{93.33} \approx 0.68 \]

About 68% of the variation in quiz scores lines up with which method a student used. In real studies you'd rarely see an effect that large, which is a reminder that this is a made-up, tidy example.

## The three assumptions (and what to do when they fail)

1. **Independence.** Each score comes from a different person, and nobody's score affects anyone else's. If the same students tried all three methods, you need a *repeated-measures* ANOVA instead.
2. **Roughly normal data in each group.** ANOVA copes with mild skew, especially with equal group sizes. It copes badly with big outliers.
3. **Similar spread in each group.** Here all three groups have exactly the same within-group variance (2.5), which is ideal. If one group is far more spread out, use **Welch's ANOVA**.

If your data are badly skewed, ranked, or have an extreme outlier, switch to the [Kruskal–Wallis test](/guides/kruskal-wallis-test), which works on ranks instead of raw values. That guide shows a dataset where one outlier hides a real difference from ANOVA but not from Kruskal–Wallis.

## One-way, two-way, and the "2x3" you'll see in papers

- **One-way ANOVA** has one factor (here, revision method) with any number of levels.
- **Two-way ANOVA** has two factors, say revision method *and* whether the student slept 8 hours. It tests each factor and their **interaction**: does the best method depend on sleep?
- A **2x3 ANOVA** is a two-way ANOVA where one factor has 2 levels and the other has 3, giving 6 groups in total.

With two groups, a one-way ANOVA and a pooled t-test give the same p-value; in fact \(F = t^2\).

## Common mistakes

- **Running ANOVA, getting p < 0.05, and declaring the biggest mean the winner** without a post-hoc test.
- **Mixing up SSB and SSW.** Between = group means vs the grand mean. Within = each value vs its own group mean.
- **Using \(N - 1\) for the within degrees of freedom.** It's \(N - k\), one lost for each group mean you estimated.
- **Ignoring an outlier.** One wild value inflates \(SS_W\), shrinks \(F\), and can hide a real effect.

## A short history

The method comes from Ronald Fisher, who developed it while analysing crop experiments at the Rothamsted agricultural station in England. He set it out for a wide audience in his 1925 book *Statistical Methods for Research Workers*, and the \(F\) in the F-ratio is named in his honour.

## Practise it with an AI tutor

ANOVA sticks once you've filled in a table yourself. Try asking:

> Give me three small groups of data and let me compute SSB, SSW, F and the conclusion one step at a time. Check each number before I move on.

> Here's an ANOVA table from my lab report. Explain what each row means and write me one sentence I could use to report the result.

You can work through problems like these with Gauss or Pascal among our [Math tutors](/app/explore?tag=Mathematics).

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Studied the top-ranking explanations (numiqo, GraphPad, Investopedia) and checked the method against OpenStax Introductory Statistics (F distribution and one-way ANOVA). Every number in the worked example was computed in code; the p-value uses the exact F(2, 12) tail.",
  faq: [
    {
      q: "Why use an ANOVA instead of a t-test?",
      a: "A t-test compares two groups. With three or more groups you'd need several t-tests, and each one adds a 5% chance of a false alarm: three tests push it to about 14%. ANOVA asks one overall question at the 5% level first.",
    },
    {
      q: "What can ANOVA not tell you?",
      a: "Which groups differ, and how big the difference is. A significant result only says at least one mean is different. Use a post-hoc test such as Tukey's HSD for the pairs and eta squared for the effect size.",
    },
    {
      q: "What are the 3 ANOVA assumptions?",
      a: "Independent observations, roughly normal data in each group, and similar variances across groups. If variances differ, use Welch's ANOVA. If the data are skewed or ranked, use the Kruskal–Wallis test.",
    },
    {
      q: "What does a 2x3 ANOVA mean?",
      a: "A two-way ANOVA with two factors: one with 2 levels and one with 3, so 6 groups in total. It tests each factor and whether they interact.",
    },
    {
      q: "What is a good F value in ANOVA?",
      a: "There's no fixed cut-off: it depends on the degrees of freedom. With 2 and 12 degrees of freedom, F needs to be above about 3.89 to be significant at 5%. Software gives you the p-value directly.",
    },
    {
      q: "Is ANOVA the same as regression?",
      a: "They're closely related. A one-way ANOVA is a regression with the group as a categorical predictor, and both give the same F-test. ANOVA is the usual way to present it when you're comparing group means.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Introductory Statistics, F Distribution and One-Way ANOVA",
      url: "https://openstax.org/books/introductory-statistics-2e/pages/13-introduction",
    },
    { label: "Wikipedia: Analysis of variance", url: "https://en.wikipedia.org/wiki/Analysis_of_variance" },
    {
      label: "GraphPad: Ultimate Guide to ANOVA",
      url: "https://www.graphpad.com/guides/the-ultimate-guide-to-anova",
    },
  ],
  related: ["kruskal-wallis-test", "how-to-find-p-value", "null-hypothesis", "descriptive-statistics"],
};
