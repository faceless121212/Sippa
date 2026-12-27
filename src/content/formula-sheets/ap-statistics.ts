import type { FormulaSheet } from "./types";

export const apStatistics: FormulaSheet = {
  slug: "ap-statistics-formula-sheet",
  title: "AP Statistics Formula Sheet (Free PDF, Explained)",
  seoTitle: "AP Statistics Formula Sheet: Free PDF + What It Means",
  description:
    "Every AP Statistics formula in one free PDF: what each symbol means, when to use it, and which ones are on the exam sheet vs which to memorize.",
  exam: "AP Statistics",
  board: "College Board · United States",
  keyword: "ap statistics formula sheet",
  keywords: [
    "ap stats formula sheet",
    "ap statistics formulas",
    "ap statistics reference sheet",
    "ap stats equations",
  ],
  updated: "2026-12-26",
  dek: "Descriptive statistics, probability, sampling distributions and inference: the formulas you get on exam day, explained, plus the ones the sheet leaves out.",
  tutor: { id: "carl-friedrich-gauss", name: "Carl Friedrich Gauss" },
  sections: [
    {
      title: "Describing data",
      formulas: [
        {
          name: "Sample mean",
          tex: String.raw`\bar{x} = \frac{1}{n}\sum x_i = \frac{\sum x_i}{n}`,
          vars: "n = sample size, xᵢ = each value",
          use: "The center of a quantitative data set.",
          given: true,
        },
        {
          name: "Sample standard deviation",
          tex: String.raw`s_x = \sqrt{\frac{1}{n-1}\sum (x_i - \bar{x})^2}`,
          vars: "Divide by n − 1, not n, for a sample",
          use: "Typical distance of values from the mean.",
          given: true,
        },
        {
          name: "Interquartile range",
          tex: String.raw`\text{IQR} = Q_3 - Q_1`,
          vars: "Q₁, Q₃ = first and third quartiles",
          use: "A spread measure that resists outliers.",
          given: false,
        },
        {
          name: "1.5 × IQR outlier rule",
          tex: String.raw`x < Q_1 - 1.5\,\text{IQR} \quad\text{or}\quad x > Q_3 + 1.5\,\text{IQR}`,
          use: "Deciding whether a point counts as an outlier on a boxplot.",
          given: false,
        },
        {
          name: "z-score (standardized value)",
          tex: String.raw`z = \frac{x - \mu}{\sigma}`,
          vars: "μ = mean, σ = standard deviation",
          use: "How many standard deviations a value is from the mean; Normal-table lookups.",
          given: false,
        },
      ],
    },
    {
      title: "Two-variable data and regression",
      formulas: [
        {
          name: "Least-squares regression line",
          tex: String.raw`\hat{y} = a + bx`,
          vars: "ŷ = predicted y, a = intercept, b = slope",
          use: "Predicting y from x after checking the scatterplot is linear.",
          given: true,
        },
        {
          name: "Slope from summary statistics",
          tex: String.raw`b = r\,\frac{s_y}{s_x}`,
          vars: "r = correlation, s = standard deviations",
          use: "Building the LSRL without raw data.",
          given: true,
        },
        {
          name: "The line passes through the means",
          tex: String.raw`\bar{y} = a + b\bar{x}`,
          use: "Solving for the intercept a once you have b.",
          given: true,
        },
        {
          name: "Correlation",
          tex: String.raw`r = \frac{1}{n-1}\sum \left(\frac{x_i - \bar{x}}{s_x}\right)\left(\frac{y_i - \bar{y}}{s_y}\right)`,
          use: "Strength and direction of a linear relationship (−1 to 1).",
          given: true,
        },
        {
          name: "Residual",
          tex: String.raw`\text{residual} = y - \hat{y}`,
          use: "Actual minus predicted; residual plots check whether a line fits.",
          given: false,
        },
        {
          name: "Coefficient of determination",
          tex: String.raw`r^2`,
          use: "Share of the variation in y explained by the linear model in x.",
          given: false,
        },
      ],
    },
    {
      title: "Probability and random variables",
      formulas: [
        {
          name: "Addition rule",
          tex: String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)`,
          use: "Probability of A or B.",
          given: true,
        },
        {
          name: "Conditional probability",
          tex: String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`,
          use: "Probability of A given B happened; two-way tables.",
          given: true,
        },
        {
          name: "Independence",
          tex: String.raw`P(A \cap B) = P(A)\,P(B) \iff P(A\mid B) = P(A)`,
          use: "Checking or using independent events.",
          given: false,
        },
        {
          name: "Mean (expected value) of a discrete random variable",
          tex: String.raw`\mu_X = E(X) = \sum x_i\, P(x_i)`,
          use: "Long-run average outcome.",
          given: true,
        },
        {
          name: "Standard deviation of a discrete random variable",
          tex: String.raw`\sigma_X = \sqrt{\sum (x_i - \mu_X)^2 P(x_i)}`,
          use: "Spread of a random variable.",
          given: true,
        },
        {
          name: "Combining random variables",
          tex: String.raw`\mu_{X\pm Y} = \mu_X \pm \mu_Y,\qquad \sigma^2_{X\pm Y} = \sigma^2_X + \sigma^2_Y`,
          vars: "Variances add only if X and Y are independent",
          use: "Sums and differences, e.g. total weight of two items.",
          given: false,
        },
        {
          name: "Linear transformation",
          tex: String.raw`\mu_{a+bX} = a + b\mu_X,\qquad \sigma_{a+bX} = |b|\,\sigma_X`,
          use: "Changing units, adding a fee.",
          given: false,
        },
      ],
    },
    {
      title: "Binomial and geometric distributions",
      formulas: [
        {
          name: "Binomial probability",
          tex: String.raw`P(X = x) = \binom{n}{x} p^x (1-p)^{n-x}`,
          vars: "n trials, success probability p, x successes",
          use: "Fixed number of independent trials with the same p.",
          given: true,
        },
        {
          name: "Binomial mean and SD",
          tex: String.raw`\mu_X = np,\qquad \sigma_X = \sqrt{np(1-p)}`,
          use: "Center and spread of a binomial count.",
          given: true,
        },
        {
          name: "Geometric probability",
          tex: String.raw`P(X = x) = (1-p)^{x-1}\,p`,
          vars: "x = trial on which the first success happens",
          use: "Waiting for the first success.",
          given: true,
        },
        {
          name: "Geometric mean and SD",
          tex: String.raw`\mu_X = \frac{1}{p},\qquad \sigma_X = \frac{\sqrt{1-p}}{p}`,
          use: "Expected number of trials until the first success.",
          given: true,
        },
      ],
    },
    {
      title: "Sampling distributions and inference",
      formulas: [
        {
          name: "Standardized test statistic",
          tex: String.raw`\text{test statistic} = \frac{\text{statistic} - \text{parameter}}{\text{standard error of the statistic}}`,
          use: "Every z and t test has this shape.",
          given: true,
        },
        {
          name: "Confidence interval",
          tex: String.raw`\text{statistic} \pm (\text{critical value})(\text{standard error of the statistic})`,
          use: "Every interval has this shape: point estimate ± margin of error.",
          given: true,
        },
        {
          name: "Sampling distribution of a sample proportion",
          tex: String.raw`\mu_{\hat p} = p,\qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}},\qquad SE = \sqrt{\frac{\hat p(1-\hat p)}{n}}`,
          vars: "Use p₀ in the SD for a test; use p̂ in the SE for an interval",
          use: "One-proportion z interval or test.",
          given: true,
        },
        {
          name: "Difference of two proportions",
          tex: String.raw`SE = \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}}`,
          vars: "For a test of p₁ = p₂, use the pooled p̂c in both terms",
          use: "Two-proportion z interval.",
          given: true,
        },
        {
          name: "Pooled proportion",
          tex: String.raw`\hat p_c = \frac{X_1 + X_2}{n_1 + n_2}`,
          use: "Two-proportion z test when H₀ says p₁ = p₂.",
          given: true,
        },
        {
          name: "Sampling distribution of a sample mean",
          tex: String.raw`\mu_{\bar x} = \mu,\qquad \sigma_{\bar x} = \frac{\sigma}{\sqrt n},\qquad SE = \frac{s}{\sqrt n}`,
          use: "One-sample t interval or test (df = n − 1).",
          given: true,
        },
        {
          name: "Difference of two means",
          tex: String.raw`SE = \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}`,
          use: "Two-sample t interval or test (not paired data: paired data uses the differences).",
          given: true,
        },
        {
          name: "Slope of a regression line",
          tex: String.raw`SE_b = \frac{s}{s_x\sqrt{n-1}},\qquad s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}}`,
          use: "t interval or test for the slope (df = n − 2).",
          given: true,
        },
        {
          name: "Chi-square statistic",
          tex: String.raw`\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}`,
          use: "Goodness of fit, homogeneity, independence.",
          given: true,
        },
        {
          name: "Expected count in a two-way table",
          tex: String.raw`\text{expected} = \frac{(\text{row total})(\text{column total})}{\text{table total}}`,
          use: "Chi-square tests of homogeneity or independence.",
          given: false,
        },
        {
          name: "Sample size for a margin of error",
          tex: String.raw`n \ge \left(\frac{z^*}{ME}\right)^2 p^*(1-p^*)`,
          vars: "Use p* = 0.5 when you have no estimate",
          use: "Planning a survey for a target margin of error.",
          given: false,
        },
      ],
    },
  ],
  tips: [
    "The sheet gives formulas, not conditions: you still have to state and check random, 10% and Large Counts / Normal conditions.",
    "Write the formula with numbers substituted before using the calculator; graders give credit for the setup.",
    "Interpret every interval and P-value in context of the question.",
    "Degrees of freedom are on you: n − 1 for one-sample t, n − 2 for slope, (rows − 1)(columns − 1) for chi-square tables.",
  ],
  faq: [
    {
      q: "Do you get a formula sheet on the AP Statistics exam?",
      a: "Yes. The College Board gives a formula sheet plus the standard Normal, t and chi-square tables for both sections. It does not list conditions for inference, the outlier rule, or how to combine random variables, so you need to know those yourself.",
    },
    {
      q: "Which AP Statistics formulas are not on the sheet?",
      a: "The 1.5 × IQR outlier rule, z-scores for individual values, residuals and r², the rules for combining random variables and linear transformations, the expected-count formula for two-way tables and the sample-size formula. They are marked 'Memorize' on this page.",
    },
    {
      q: "Can I use a calculator on AP Statistics?",
      a: "Yes, a graphing calculator is allowed on both sections, and it does most of the computation. The formulas still matter because free-response answers need the setup written out.",
    },
    {
      q: "Is this the official College Board sheet?",
      a: "No. It is our own compilation of the same formulas with explanations added. Always check the College Board's current exam page for the official sheet before exam day.",
    },
    {
      q: "How should I study with a formula sheet?",
      a: "Practise with the sheet open from the start so you know where everything is, then focus your memory on the conditions, interpretations and the formulas that are missing from it.",
    },
  ],
  relatedGuides: [
    "descriptive-statistics",
    "null-hypothesis",
    "what-is-probability",
    "bayes-theorem-explained",
    "is-statistics-hard",
  ],
};
