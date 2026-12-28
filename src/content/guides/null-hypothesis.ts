import type { Guide } from "./types";

export const nullHypothesis: Guide = {
  slug: "null-hypothesis",
  kind: "explainer",
  title: "The Null Hypothesis Explained (With a Worked Example)",
  seoTitle: "Null Hypothesis Explained: Definition and Examples",
  description:
    "What the null hypothesis is, how it differs from the alternative, how p-values test it, and a worked coin-flip example you can follow step by step.",
  keyword: "null hypothesis",
  keywords: [
    "null hypothesis",
    "what is a null hypothesis",
    "null hypothesis example",
    "null vs alternative hypothesis",
    "reject the null hypothesis",
    "what is a null hypothesis in statistics",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "The null hypothesis is the 'nothing interesting is going on' claim that a statistical test tries to knock down. Once you see it as a default you challenge with evidence, hypothesis testing gets much less mysterious.",
  body: String.raw`
## What is the null hypothesis?

**The null hypothesis (written \(H_0\)) is the default claim that there is no effect, no difference or no relationship, and a statistical test asks whether the data give enough evidence to reject it.**

If you're testing a new drug, \(H_0\) says the drug works no better than a placebo. If you're checking whether a coin is fair, \(H_0\) says the chance of heads is exactly one half. The null hypothesis is deliberately boring: it's the world in which nothing you hoped to find is real.

## The intuition: innocent until proven guilty

A courtroom is the classic analogy. The defendant is presumed innocent (the null hypothesis). The prosecution brings evidence. If the evidence would be very surprising for an innocent person, the jury rejects innocence. If not, the verdict is "not guilty", which is not the same as proven innocent.

Statistics works the same way. You assume \(H_0\) is true, then ask: *how surprising would my data be if it were?* Very surprising data count as evidence against \(H_0\). Unsurprising data mean you "fail to reject" it. You never "accept" or "prove" the null; you just lack enough evidence against it.

## Null vs alternative hypothesis

Every test pairs the null with an **alternative hypothesis** (\(H_1\) or \(H_a\)), the claim you'd believe if the null falls.

| Question | Null hypothesis \(H_0\) | Alternative \(H_1\) |
|---|---|---|
| Is the coin fair? | \(p = 0.5\) | \(p \neq 0.5\) |
| Does the drug lower blood pressure? | mean change \(= 0\) | mean change \(< 0\) |
| Are height and income related? | correlation \(= 0\) | correlation \(\neq 0\) |

An alternative with \(\neq\) is **two-sided** (an effect in either direction counts). One with \(<\) or \(>\) is **one-sided**. Decide which before you look at the data, not after.

## How a hypothesis test works

1. **State \(H_0\) and \(H_1\).**
2. **Choose a significance level** \(\alpha\), the risk of wrongly rejecting a true null you're willing to accept. The convention is \(\alpha = 0.05\).
3. **Collect data and compute a test statistic**, a number that measures how far the data sit from what \(H_0\) predicts.
4. **Find the p-value**: the probability, *assuming \(H_0\) is true*, of getting data at least as extreme as yours.
5. **Decide.** If \(p \le \alpha\), reject \(H_0\). If \(p > \alpha\), fail to reject it.

The key formula is just the definition of the p-value:

\[ p = P(\text{data at least this extreme} \mid H_0 \text{ true}) \]

## Worked example: is this coin fair?

You flip a coin 100 times and get 60 heads. Is the coin biased?

**Step 1: hypotheses.** \(H_0: p = 0.5\) (fair). \(H_1: p \neq 0.5\) (biased either way), so the test is two-sided.

**Step 2: significance level.** \(\alpha = 0.05\).

**Step 3: what would a fair coin do?** If \(H_0\) is true, the number of heads follows a binomial distribution with \(n = 100\) and \(p = 0.5\). Its mean is \(np = 50\) and its standard deviation is \(\sqrt{np(1-p)} = \sqrt{25} = 5\). Our 60 heads is two standard deviations above the mean.

**Step 4: the p-value.** The exact probability of 60 or more heads from a fair coin is about 0.0284. Because the test is two-sided, we also count results as extreme in the other direction (40 or fewer heads), so

\[ p \approx 2 \times 0.0284 = 0.0569 \]

**Step 5: decide.** \(0.0569 > 0.05\), so we **fail to reject** \(H_0\). Sixty heads is unusual but not unusual enough, at the 5% level, to call the coin biased. With more flips showing the same 60% rate, the evidence would grow and the p-value would shrink.

(A quick normal approximation, \(z = (60 - 50)/5 = 2\), gives \(p \approx 0.046\), which would just reject. That's a useful lesson: borderline results can flip depending on the method, so report the p-value rather than only "significant or not".)

## Common mistakes

- **"Fail to reject" is not "accept".** Not finding evidence against \(H_0\) doesn't prove it. The study may simply be too small.
- **The p-value is not the probability that \(H_0\) is true.** It's the probability of the data *given* \(H_0\). Mixing these up is the single most common error, even in published papers.
- **Statistically significant isn't the same as important.** With a huge sample, a tiny, useless effect can have a very small p-value. Always look at the effect size too.
- **Choosing a one-sided test after seeing the data.** That quietly halves your p-value and is a form of cheating.
- **Testing many things and reporting the one that worked.** Run 20 tests at \(\alpha = 0.05\) and you expect about one false positive by chance alone.

## Type I and Type II errors

Two things can go wrong:

- A **Type I error** is rejecting a null hypothesis that's actually true (a false alarm). Its probability is \(\alpha\).
- A **Type II error** is failing to reject a null that's actually false (a missed effect). Its probability is \(\beta\), and \(1 - \beta\) is the test's **power**.

Lowering \(\alpha\) makes false alarms rarer but misses more real effects. The main way to reduce both at once is a bigger sample.

## A short history

The idea of testing a "null" against data goes back to Ronald Fisher in the 1920s and 1930s, who popularised p-values and the 5% threshold in agricultural experiments. Jerzy Neyman and Egon Pearson then added the alternative hypothesis, Type I and II errors and power. Today's textbook method is a blend of the two approaches, which is partly why it confuses people. Long before either, Pierre-Simon Laplace was already asking whether patterns in birth records were too large to be chance, and Blaise Pascal's work on probability laid the groundwork. You can meet Pascal among our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

Hypothesis testing clicks when you set up a few tests yourself. Try prompts like these with any AI tutor:

> I'll describe an experiment. Don't solve it. Ask me to state the null and alternative hypotheses first, then check whether my test should be one-sided or two-sided.

> Give me a p-value of 0.03 and a sentence interpreting it. Include one subtle mistake in the sentence and ask me to find it.

> Quiz me on the difference between a Type I and a Type II error with three real-world scenarios.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*

For the bigger picture, read [what statistics is](/guides/what-is-statistics) and [descriptive statistics](/guides/descriptive-statistics), or see whether [statistics is hard](/guides/is-statistics-hard).
`,
  methodology:
    "Written from standard introductory statistics definitions (OpenStax Introductory Statistics) and checked against the NIST/SEMATECH e-Handbook. The worked example's binomial probabilities were computed exactly in Python.",
  faq: [
    {
      q: "What is the null hypothesis in simple terms?",
      a: "It's the default claim that nothing is going on: no effect, no difference, no relationship. A statistical test checks whether your data are surprising enough to reject it.",
    },
    {
      q: "What does it mean to reject the null hypothesis?",
      a: "It means the data would be very unlikely if the null hypothesis were true (the p-value is at or below your significance level, usually 0.05), so you conclude there is evidence for the alternative.",
    },
    {
      q: "Can you accept the null hypothesis?",
      a: "Strictly, no. You either reject it or fail to reject it. Failing to reject only means the evidence wasn't strong enough, not that the null is proven true.",
    },
    {
      q: "What is the difference between the null and alternative hypothesis?",
      a: "The null (H0) states no effect or no difference. The alternative (H1) states the effect or difference you suspect. The test weighs evidence against the null in favour of the alternative.",
    },
    {
      q: "How do you write a null hypothesis?",
      a: "State it as an equality about a population parameter, for example H0: μ = 100 or H0: p = 0.5. The alternative then uses ≠, < or >.",
    },
    {
      q: "Is a p-value the probability that the null hypothesis is true?",
      a: "No. It is the probability of getting data at least as extreme as yours if the null were true. That's a common and important misunderstanding.",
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
    {
      label: "Khan Academy: Statistics and probability",
      url: "https://www.khanacademy.org/math/statistics-probability",
    },
  ],
  related: ["what-is-statistics", "descriptive-statistics", "how-to-find-p-value", "is-statistics-hard"],
};
