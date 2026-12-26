import type { Guide } from "./types";

export const bayesTheoremExplained: Guide = {
  slug: "bayes-theorem-explained",
  kind: "explainer",
  title: "Bayes' Theorem Explained Simply, With a Medical Test Example",
  seoTitle: "Bayes' Theorem Explained: Formula and Simple Example",
  description:
    "What Bayes' theorem is, the formula, and a step-by-step medical test example showing why a positive result can still mean you're probably healthy.",
  keyword: "bayes theorem",
  keywords: [
    "bayes theorem",
    "bayes' theorem explained",
    "bayes theorem formula",
    "bayes theorem example",
    "bayes rule",
    "conditional probability bayes",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "A test that's 90% accurate comes back positive for a rare disease. Are you 90% likely to have it? Almost certainly not. Bayes' theorem shows why, and how to update any belief when new evidence arrives.",
  body: String.raw`
## What is Bayes' theorem?

**Bayes' theorem** tells you how to update the probability of a belief when you get new evidence. It turns "how likely is the evidence if the belief is true?" into "how likely is the belief, given the evidence?":

\[ P(A \mid B) = \frac{P(B \mid A)\, P(A)}{P(B)} \]

Here \(P(A \mid B)\) means "the probability of A given B". If you need a refresher on the basics, start with [what probability is](/guides/what-is-probability).

## The parts of the formula

- \(P(A)\) is the **prior**: how likely A was before the evidence.
- \(P(B \mid A)\) is the **likelihood**: how likely the evidence is if A is true.
- \(P(B)\) is the **total probability of the evidence**, from every way it can happen.
- \(P(A \mid B)\) is the **posterior**: your updated belief after seeing B.

The denominator is usually found by adding up both routes to the evidence:

\[ P(B) = P(B \mid A)\,P(A) + P(B \mid \text{not } A)\,P(\text{not } A) \]

## The intuition: count people, not percentages

Bayes' theorem feels slippery with percentages but obvious with counts. Imagine 1,000 people, and a disease that 1% of them have:

- **10 people are sick.** The test catches 90% of them: **9 test positive**.
- **990 people are healthy.** The test wrongly flags 9% of them: about **89 test positive**.

So about 98 people test positive, and only 9 of them are actually sick. If you test positive, your chance of being sick is roughly \(9/98\), about 9%. The healthy group is so much larger that its false alarms swamp the true positives.

## Worked example: the medical test, with the formula

Let \(D\) = "has the disease" and \(+\) = "tests positive". We know:

- Prior: \(P(D) = 0.01\), so \(P(\text{not } D) = 0.99\).
- Sensitivity: \(P(+ \mid D) = 0.90\).
- False positive rate: \(P(+ \mid \text{not } D) = 0.09\).

**Step 1: total probability of a positive test.**

\[ P(+) = (0.90)(0.01) + (0.09)(0.99) = 0.009 + 0.0891 = 0.0981 \]

**Step 2: apply Bayes' theorem.**

\[ P(D \mid +) = \frac{(0.90)(0.01)}{0.0981} = \frac{0.009}{0.0981} \approx 0.092 \]

About **9.2%**, matching the head count. The test is useful (it raised the probability from 1% to 9%), but one positive result is far from a diagnosis.

**Step 3: a second positive test.** Now use 0.092 as the new prior and assume the second test is independent:

\[ P(D \mid ++) = \frac{(0.90)(0.092)}{(0.90)(0.092) + (0.09)(0.908)} \approx 0.50 \]

Two positives take you to about 50%. This is Bayesian updating: **yesterday's posterior becomes today's prior**. It's why doctors confirm surprising results with a second test.

## Second worked example: a spam filter

Suppose 40% of the email you receive is spam. The word "free" appears in 25% of spam emails but only 2% of genuine ones. An email arrives containing "free". How likely is it to be spam?

1. **Prior:** \(P(\text{spam}) = 0.40\), so \(P(\text{not spam}) = 0.60\).
2. **Likelihoods:** \(P(\text{free} \mid \text{spam}) = 0.25\) and \(P(\text{free} \mid \text{not spam}) = 0.02\).
3. **Evidence:** \(P(\text{free}) = 0.25 \times 0.40 + 0.02 \times 0.60 = 0.100 + 0.012 = 0.112\).
4. **Posterior:**

\[ P(\text{spam} \mid \text{free}) = \frac{0.25 \times 0.40}{0.112} \approx 0.893 \]

One word moves the estimate from 40% to about 89%. A real filter combines many words this way, updating after each one, which is why the method is often called "naive Bayes".

## Practice problems

1. **Two machines.** Machine A makes 60% of a factory's parts and 3% of its parts are defective. Machine B makes 40%, with 5% defective. A part is defective. What's the chance it came from B?
   **Answer:** \(\dfrac{0.40 \times 0.05}{0.60 \times 0.03 + 0.40 \times 0.05} = \dfrac{0.020}{0.038} \approx 0.53\). B makes fewer parts but more of the defective ones.
2. **The weather forecast.** It rains on 10% of days. On rainy days the forecast predicted rain 90% of the time; on dry days it wrongly predicted rain 20% of the time. The forecast says rain. How likely is rain?
   **Answer:** \(\dfrac{0.09}{0.09 + 0.18} = \tfrac{1}{3}\). Because dry days are so common, most rain forecasts come on dry days.
3. **Spot the trap.** "The test is 99% accurate, so a positive result means a 99% chance of disease." What's missing?
   **Answer:** the prior. Without knowing how common the disease is, you can't turn accuracy into a posterior.

## Where Bayes' theorem is used

- **Medicine:** interpreting screening tests and diagnoses.
- **Spam filters:** the probability an email is spam given the words it contains.
- **Machine learning and AI:** naive Bayes classifiers and Bayesian models of uncertainty.
- **Law:** weighing forensic evidence correctly.
- **Science:** Bayesian statistics, an alternative to the classical [null hypothesis](/guides/null-hypothesis) test, treats every result as an update to what we believed before.
- **Search and rescue:** searchers have used Bayesian methods to narrow down where to look for lost ships and aircraft.

## Common mistakes

- **Ignoring the base rate.** Forgetting the prior, here the 1% prevalence, is the classic error, called **base rate neglect**.
- **Confusing \(P(A \mid B)\) with \(P(B \mid A)\).** "90% of sick people test positive" is not "90% of positive people are sick". Swapping them is sometimes called the prosecutor's fallacy when it happens in court.
- **Forgetting false positives in the denominator.** \(P(B)\) must include every route to the evidence.
- **Treating dependent tests as independent.** Repeating the same flawed test doesn't give independent evidence.

## A short history

Bayes' theorem is named after **Thomas Bayes**, an English Presbyterian minister and mathematician. He never published it: after his death in 1761, his friend Richard Price edited his notes and presented *An Essay towards solving a Problem in the Doctrine of Chances* to the Royal Society in 1763. The French mathematician **Pierre-Simon Laplace** independently developed the idea in 1774 and turned it into a general method, which is why some historians argue it should share his name.

Probability itself began a century earlier with [Pascal](/app/c/blaise-pascal) and [Fermat](/app/c/pierre-de-fermat), and [Alan Turing](/app/c/alan-turing) used Bayesian reasoning at Bletchley Park to help break Enigma. They're among our [Math tutors](/app/explore?tag=Mathematics) and [Computer Science tutors](/app/explore?tag=Computer%20Science).

## Practise it with an AI tutor

> "Give me a Bayes' theorem problem with a medical test. Make me draw the 1,000-person table before I use the formula."

> "Explain the difference between P(A | B) and P(B | A) with three everyday examples, then quiz me."

> "Walk me through how a spam filter uses Bayes' theorem, and let me calculate one example."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard probability references (OpenStax Introductory Statistics, Stanford Encyclopedia of Philosophy) and checked by recomputing every value in Python: 0.009 / 0.0981 ≈ 0.092 and the second-test posterior ≈ 0.50.",
  faq: [
    {
      q: "What is Bayes' theorem in simple terms?",
      a: "It's a formula for updating a probability when you get new evidence: P(A | B) = P(B | A) × P(A) / P(B).",
    },
    {
      q: "What is a simple example of Bayes' theorem?",
      a: "A disease affects 1% of people and a test catches 90% of cases but has a 9% false positive rate. A positive result means only about a 9% chance of having the disease.",
    },
    {
      q: "What is the difference between prior and posterior?",
      a: "The prior is your probability before the evidence; the posterior is the updated probability after it.",
    },
    {
      q: "Why does a positive test not mean you have the disease?",
      a: "When a disease is rare, the false positives from the large healthy group can outnumber the true positives from the small sick group.",
    },
    {
      q: "Who discovered Bayes' theorem?",
      a: "Thomas Bayes, whose essay was published after his death by Richard Price in 1763. Pierre-Simon Laplace developed it independently in 1774.",
    },
    {
      q: "Where is Bayes' theorem used?",
      a: "In medical testing, spam filters, machine learning, forensic evidence and Bayesian statistics.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Introductory Statistics 2e",
      url: "https://openstax.org/details/books/introductory-statistics-2e",
    },
    {
      label: "Stanford Encyclopedia of Philosophy: Bayes' Theorem",
      url: "https://plato.stanford.edu/entries/bayes-theorem/",
    },
    { label: "Britannica: Bayes's theorem", url: "https://www.britannica.com/topic/Bayess-theorem" },
    { label: "Wikipedia: Bayes' theorem", url: "https://en.wikipedia.org/wiki/Bayes%27_theorem" },
  ],
  related: ["what-is-probability", "null-hypothesis", "what-is-statistics"],
};
