import type { Guide } from "./types";

export const whatIsProbability: Guide = {
  slug: "what-is-probability",
  kind: "explainer",
  title: "What Is Probability? Basic Rules With Examples",
  seoTitle: "What Is Probability? Definition, Rules and Examples",
  description:
    "What probability is, how to calculate it, the addition, multiplication and complement rules, and the dice puzzle that started it all, with worked examples.",
  keyword: "what is probability",
  keywords: [
    "what is probability",
    "probability explained",
    "how to calculate probability",
    "probability rules",
    "probability formula",
    "basic probability examples",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Probability is the maths of uncertainty: a number between 0 and 1 that says how likely something is. A few rules handle dice, cards, weather forecasts and medical tests alike.",
  body: String.raw`
## What is probability?

**Probability** is a number between 0 and 1 that measures how likely an event is. 0 means impossible, 1 means certain, and 0.5 means as likely as not. When every outcome is equally likely:

\[ P(A) = \frac{\text{number of outcomes where } A \text{ happens}}{\text{total number of possible outcomes}} \]

Roll a fair six-sided die: the probability of a 6 is \(P(6) = \tfrac{1}{6} \approx 0.167\), or about 16.7%.

## The intuition: what happens in the long run

Probability describes long-run frequency. If you flip a fair coin 10 times you might get 7 heads, but flip it 10,000 times and the share of heads will settle very close to 50%. This is the **law of large numbers**.

That's why a 30% chance of rain doesn't mean the forecast was "wrong" if it rains. It means that on days like this one, it rains about 3 times in 10. Probability can't tell you what will happen once; it tells you what to expect over many tries.

## The key words

- **Experiment:** something with an uncertain result, like rolling a die.
- **Sample space:** the set of all possible outcomes, here \(\{1, 2, 3, 4, 5, 6\}\).
- **Event:** a group of outcomes you care about, like "roll an even number", \(\{2, 4, 6\}\).
- **Independent events:** one doesn't affect the other (two separate coin flips).
- **Mutually exclusive events:** they can't both happen (rolling a 2 and a 5 on one roll).

## The four rules you need

**1. Complement rule.** The probability something does *not* happen:

\[ P(\text{not } A) = 1 - P(A) \]

**2. Addition rule** (A *or* B):

\[ P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B) \]

You subtract the overlap so it isn't counted twice. If A and B are mutually exclusive, the overlap is 0.

**3. Multiplication rule** for independent events (A *and* B):

\[ P(A \text{ and } B) = P(A) \times P(B) \]

**4. Conditional probability**, the chance of A given that B has happened:

\[ P(A \mid B) = \frac{P(A \text{ and } B)}{P(B)} \]

Conditional probability leads directly to [Bayes' theorem](/guides/bayes-theorem-explained), which flips it around.

## Worked examples

**Example 1: two dice summing to 7.** Two dice give \(6 \times 6 = 36\) equally likely outcomes. The pairs that sum to 7 are (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): six of them. So \(P(7) = \tfrac{6}{36} = \tfrac{1}{6}\). Seven is the most likely total.

**Example 2: a heart or a king.** From a standard 52-card deck, \(P(\text{heart}) = \tfrac{13}{52}\) and \(P(\text{king}) = \tfrac{4}{52}\). One card is both, the king of hearts, so

\[ P(\text{heart or king}) = \frac{13}{52} + \frac{4}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13} \approx 0.31 \]

**Example 3: at least one six in four rolls.** "At least one" problems are easiest through the complement. The chance of *no* six in one roll is \(\tfrac{5}{6}\), so in four independent rolls it's \(\left(\tfrac{5}{6}\right)^{4} \approx 0.482\). Therefore

\[ P(\text{at least one six}) = 1 - \left(\tfrac{5}{6}\right)^{4} \approx 0.518 \]

slightly better than even odds, as you'll see in the history below.

## Expected value: what you win on average

Probability tells you how likely each outcome is. **Expected value** tells you what happens on average if you repeat something many times. Multiply each outcome by its probability and add them up.

Suppose a game costs $1 to play. You roll a die, and a six pays $5 (your dollar isn't returned). The expected value per game is

\[ \tfrac{1}{6} \times 5 - 1 \approx -0.17 \]

On average you lose about 17 cents each time. Any single game might win, but over hundreds of games the average will settle close to that figure. Casinos, insurance companies and lotteries all rely on this: each bet has an expected value that favours the house.

## Practice problems

1. **What's the probability of rolling a total of 7 with two dice?** **Answer:** 6 of the 36 equally likely pairs sum to 7, so \(\tfrac{6}{36} = \tfrac{1}{6}\).
2. **Three coin flips, all heads?** **Answer:** the flips are independent, so \(\left(\tfrac{1}{2}\right)^{3} = \tfrac{1}{8}\).
3. **Draw two cards without replacement. Both aces?** **Answer:** \(\tfrac{4}{52} \times \tfrac{3}{51} = \tfrac{1}{221} \approx 0.0045\). The second fraction changes because one ace is gone.
4. **There's a 30% chance of rain. What's the chance of no rain?** **Answer:** the complement, \(1 - 0.3 = 0.7\).
5. **A raffle sells 500 tickets for one $100 prize. Tickets cost $1. Expected value per ticket?** **Answer:** \(\tfrac{1}{500} \times 100 - 1 = -0.80\), a loss of 80 cents on average.

## Common mistakes

- **The gambler's fallacy.** After five reds on a roulette wheel, black is not "due". Independent events have no memory.
- **Adding when you should multiply.** "And" for independent events means multiply; "or" means add (minus the overlap).
- **Forgetting the overlap.** Adding \(P(\text{heart}) + P(\text{king})\) without subtracting the king of hearts gives 17/52, which is wrong.
- **Confusing \(P(A \mid B)\) with \(P(B \mid A)\).** The chance a positive test means disease is not the same as the chance a disease gives a positive test. Bayes' theorem explains the difference.
- **Assuming outcomes are equally likely when they aren't.** The totals 2 to 12 on two dice are not equally likely.

## A short history: a gambler's question

Probability theory began with a gambling puzzle. In 1654 the French writer Antoine Gombaud, known as the Chevalier de Méré, noticed that betting on at least one six in four rolls of a die tended to win, while betting on at least one double six in 24 rolls of two dice tended to lose. He asked **Blaise Pascal**, who worked it out in letters with **Pierre de Fermat**. The numbers confirm his hunch: about 0.518 for the first bet, but \(1 - \left(\tfrac{35}{36}\right)^{24} \approx 0.491\) for the second. Their correspondence laid the foundations of the subject, and Pascal's work connects to [Pascal's triangle](/guides/pascals-triangle) for counting outcomes.

Later, Jacob Bernoulli proved the law of large numbers, and Pierre-Simon Laplace wrote the first great textbook. You can ask [Pascal](/app/c/blaise-pascal) or [Fermat](/app/c/pierre-de-fermat) about the dice problem yourself; both are among our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Give me ten probability questions with dice and cards, from easy to hard. Don't give the answer until I try."

> "Explain the complement rule using the 'at least one' trick, then give me three problems to practise it."

> "Pretend you're Blaise Pascal in 1654. Walk me through the Chevalier de Méré's two bets and let me calculate them."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard introductory statistics references (OpenStax Introductory Statistics) and checked by recomputing every probability, including 1 − (5/6)⁴ ≈ 0.518 and 1 − (35/36)²⁴ ≈ 0.491.",
  faq: [
    {
      q: "What is probability in simple words?",
      a: "Probability is a number from 0 to 1 that says how likely something is: 0 is impossible, 1 is certain.",
    },
    {
      q: "How do you calculate probability?",
      a: "When outcomes are equally likely, divide the number of outcomes you want by the total number of outcomes. The chance of rolling a 6 is 1/6.",
    },
    {
      q: "What are the basic rules of probability?",
      a: "Complement: P(not A) = 1 − P(A). Addition: P(A or B) = P(A) + P(B) − P(A and B). Multiplication for independent events: P(A and B) = P(A) × P(B).",
    },
    {
      q: "What is the probability of rolling a 7 with two dice?",
      a: "6 of the 36 outcomes sum to 7, so the probability is 6/36 = 1/6.",
    },
    {
      q: "Who invented probability?",
      a: "Blaise Pascal and Pierre de Fermat founded probability theory in their 1654 letters about a gambling problem.",
    },
    {
      q: "What is the difference between probability and odds?",
      a: "Probability compares favourable outcomes to all outcomes; odds compare favourable to unfavourable. A 1/6 chance is odds of 1 to 5.",
    },
  ],
  sources: [
    {
      label: "OpenStax: Introductory Statistics 2e",
      url: "https://openstax.org/details/books/introductory-statistics-2e",
    },
    { label: "Britannica: Probability theory", url: "https://www.britannica.com/science/probability-theory" },
    {
      label: "MacTutor: The beginnings of probability",
      url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Probability/",
    },
  ],
  related: ["bayes-theorem-explained", "what-is-statistics", "pascals-triangle"],
};
