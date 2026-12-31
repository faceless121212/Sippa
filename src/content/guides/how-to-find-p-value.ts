import type { Guide } from "./types";

export const howToFindPValue: Guide = {
  slug: "how-to-find-p-value",
  kind: "howto",
  title: "How to Find the P-Value (From a Z or T Statistic)",
  seoTitle: "How to Find the P-Value: Step-by-Step Examples",
  description:
    "How to find a p-value from a z-score or t-statistic, one-tailed vs two-tailed tests, how to compare it with alpha, and what the p-value really means.",
  keyword: "how to find p value",
  keywords: [
    "how to find p value",
    "how to find p-value in statistics",
    "how to calculate p value",
    "p value from z score",
    "p value from t statistic",
    "one tailed vs two tailed p value",
    "what does p value mean",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "The p-value is the probability of getting a result at least as extreme as yours if the null hypothesis were true. Here is how to find it from a z-score or a t-statistic, by table or calculator, and how to decide what it tells you.",
  body: String.raw`
## What is a p-value?

**A p-value is the probability, assuming the null hypothesis is true, of getting a test result at least as extreme as the one you observed. To find it, compute a test statistic (such as \(z\) or \(t\)), then find the area beyond it in the matching distribution: one tail for a one-tailed test, both tails for a two-tailed test.**

A small p-value means your data would be surprising if nothing were going on, which counts as evidence against the [null hypothesis](/guides/null-hypothesis). A large p-value means your data fit comfortably with the null.

\[ p = P(\text{result at least this extreme} \mid H_0 \text{ true}) \]

## How to find the p-value: the steps

1. **State the hypotheses** \(H_0\) and \(H_1\), and decide whether \(H_1\) is one-tailed (\(<\) or \(>\)) or two-tailed (\(\neq\)).
2. **Compute the test statistic.** For a mean with known \(\sigma\), use \(z\). With \(\sigma\) estimated from a small sample, use \(t\).
3. **Find the tail area** beyond your statistic using a table, calculator or software.
4. **Double it for a two-tailed test.**
5. **Compare with the significance level** \(\alpha\) (usually 0.05). If \(p \le \alpha\), reject \(H_0\).

## Finding a p-value from a z-score

The z test statistic for a mean is

\[ z = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} \]

where \(\mu_0\) is the mean claimed by the null hypothesis. Once you have \(z\), the p-value comes from the standard normal distribution. See [how to find a z-score](/guides/how-to-find-z-score) for reading the z-table.

### Worked example: a z-test

A factory claims its bags of rice weigh 1000 g on average, with a known standard deviation of 20 g. You weigh 36 bags and find a mean of 1007 g. Is the true mean different from 1000 g?

- \(H_0: \mu = 1000\), \(H_1: \mu \neq 1000\) (two-tailed), \(\alpha = 0.05\).
- Standard error: \(\sigma / \sqrt{n} = 20 / \sqrt{36} = 20/6 \approx 3.333\).
- Test statistic: \(z = \frac{1007 - 1000}{3.333} = 2.1\).
- Area to the right of \(z = 2.1\): from the z-table, \(P(Z < 2.1) = 0.9821\), so the right tail is \(1 - 0.9821 = 0.0179\).
- Two-tailed, so double it: \(p = 2 \times 0.0179 = 0.0357\).

Since \(0.0357 \le 0.05\), we **reject \(H_0\)**. There is evidence that the mean weight is not 1000 g.

### One-tailed vs two-tailed

If the question had been "are the bags heavier than claimed?", the alternative would be \(\mu > 1000\), a one-tailed test. Then the p-value is just the right tail, \(p = 0.0179\).

| Alternative hypothesis | Tail | P-value from \(z\) |
|---|---|---|
| \(\mu > \mu_0\) | Right | \(P(Z > z)\) |
| \(\mu < \mu_0\) | Left | \(P(Z < z)\) |
| \(\mu \neq \mu_0\) | Both | \(2 \times P(Z > \lvert z \rvert)\) |

Choose the tail **before** you look at the data. Switching to a one-tailed test because it gives a smaller p-value is a well-known way to fool yourself.

## Finding a p-value from a t-statistic

When you don't know the population standard deviation and estimate it from the sample (\(s\)), use the t-statistic:

\[ t = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}, \qquad \text{degrees of freedom} = n - 1 \]

The t-distribution looks like the normal curve but has fatter tails, especially for small samples. That makes p-values a little larger than the z version for the same number.

### Worked example: a t-test

A teacher claims the class average on a test is 50. A sample of 16 students has a mean of 52 and a standard deviation of 4. Is the average different from 50?

- \(H_0: \mu = 50\), \(H_1: \mu \neq 50\), \(\alpha = 0.05\).
- Standard error: \(s / \sqrt{n} = 4 / \sqrt{16} = 1\).
- Test statistic: \(t = \frac{52 - 50}{1} = 2\), with \(16 - 1 = 15\) degrees of freedom.
- From software, the right-tail area beyond \(t = 2\) with 15 degrees of freedom is about 0.032. Two-tailed: \(p \approx 0.064\).

Since \(0.064 > 0.05\), we **fail to reject \(H_0\)**. Compare this with a z-value of 2, which would give \(p \approx 0.046\): the t-distribution's fatter tails make the same statistic less surprising.

### Using a t-table

A printed t-table doesn't give exact p-values; it lists critical values. You find the row for your degrees of freedom and see which columns your t falls between. For 15 degrees of freedom, the two-tailed critical values are about 1.753 (\(p = 0.10\)) and 2.131 (\(p = 0.05\)). Our \(t = 2\) falls between them, so \(0.05 < p < 0.10\). That's enough to make the decision, even without the exact value.

## How to find a p-value on a calculator or in software

- **TI-84:** STAT → TESTS → Z-Test or T-Test. Enter the data or summary statistics and choose the alternative (\(\neq\), \(<\), \(>\)). The p-value is shown as \(p\).
- **Excel / Google Sheets:** for a z-score, use \(\texttt{=2*(1-NORM.S.DIST(ABS(z), TRUE))}\) for two tails. For a t-statistic, use \(\texttt{=T.DIST.2T(ABS(t), df)}\).
- **Python:** \(\texttt{scipy.stats}\) has \(\texttt{norm.sf}\) and \(\texttt{t.sf}\) for right-tail areas.

## What the p-value does and doesn't tell you

- It **does** measure how compatible your data are with the null hypothesis.
- It **doesn't** give the probability that the null hypothesis is true.
- It **doesn't** measure how big or important an effect is. A tiny effect with a huge sample can have a very small p-value. Report the effect size or a confidence interval too.
- \(p = 0.049\) and \(p = 0.051\) are practically the same evidence, even though one crosses 0.05 and one doesn't.

## Common mistakes

- **Forgetting to double for a two-tailed test.**
- **Using the z-table when you should use t** (small sample, \(\sigma\) unknown).
- **Taking the area on the wrong side.** For a negative test statistic in a left-tailed test, the p-value is the left area, not the right.
- **Saying "the p-value is the chance the result is due to luck".** It's the chance of results this extreme *if* the null were true.

## Practise it with an AI tutor

The fastest way to get comfortable is to set up and solve a few tests aloud:

> Give me a hypothesis-testing problem with summary statistics. Ask me which test to use, then for the test statistic, then the p-value and decision. Check each step before I move on.

> I'll give you a p-value and a conclusion sentence. Tell me if my interpretation is correct and fix it if not.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*

Related reading: [the null hypothesis](/guides/null-hypothesis), [how to find a z-score](/guides/how-to-find-z-score) and [is statistics hard?](/guides/is-statistics-hard)
`,
  methodology:
    "Methods follow OpenStax Introductory Statistics (hypothesis testing with one sample). P-values were computed from the normal and t distributions in code and checked against published tables.",
  faq: [
    {
      q: "How do you find the p-value from a z-score?",
      a: "Look up the area beyond the z-score in a standard normal table. For a one-tailed test that area is the p-value; for a two-tailed test, double it. For z = 2.1, the right tail is 0.0179, so the two-tailed p-value is 0.0357.",
    },
    {
      q: "What does a p-value of 0.05 mean?",
      a: "If the null hypothesis were true, there would be a 5% chance of getting a result at least this extreme. It is the usual cut-off for calling a result statistically significant.",
    },
    {
      q: "When do you reject the null hypothesis?",
      a: "When the p-value is less than or equal to your significance level α, usually 0.05. Otherwise you fail to reject it.",
    },
    {
      q: "What is the difference between one-tailed and two-tailed p-values?",
      a: "A one-tailed p-value counts only the tail in the direction you predicted. A two-tailed p-value counts both tails, so it is double the one-tailed value for the z and t tests.",
    },
    {
      q: "Can a p-value be greater than 1?",
      a: "No. It is a probability, so it is always between 0 and 1. If you get more than 1, you probably doubled a tail area that was already more than 0.5.",
    },
    {
      q: "Is a smaller p-value a bigger effect?",
      a: "Not necessarily. P-values shrink as samples grow, so a huge study can find a tiny effect with a very small p-value. Look at the effect size too.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Introductory Statistics, Hypothesis Testing with One Sample",
      url: "https://openstax.org/books/introductory-statistics-2e/pages/9-introduction",
    },
    {
      label: "American Statistical Association: Statement on p-values (2016)",
      url: "https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf",
    },
  ],
  related: [
    "null-hypothesis",
    "how-to-find-z-score",
    "anova-explained",
    "is-statistics-hard",
    "descriptive-statistics",
  ],
};
