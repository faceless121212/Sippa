import type { Guide } from "./types";

export const halfLifeExplained: Guide = {
  slug: "half-life-explained",
  kind: "explainer",
  title: "Half-Life Explained: Formula, Examples and Carbon Dating",
  seoTitle: "Half-Life Explained: Formula, Examples, Carbon Dating",
  description:
    "What is half-life? How radioactive decay works, the half-life formula N = N₀(½)^(t/T), worked examples, carbon-14 dating and common mistakes.",
  keyword: "half life",
  keywords: [
    "half life",
    "half-life",
    "half life formula",
    "radioactive half life",
    "how to calculate half life",
    "carbon dating half life",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Half-life tells you how fast radioactive atoms decay, how long medicines stay in your body and how old a mummy is. Here's the idea, the formula and how to use it.",
  body: String.raw`
## What is half-life?

**Half-life is the time it takes for half of a quantity to disappear: for radioactive material, the time for half of its unstable atoms to decay.**

After one half-life, half the original atoms remain. After two, a quarter. After three, an eighth. The amount never quite reaches zero; it keeps halving. Each radioactive isotope has its own fixed half-life, from fractions of a second to billions of years.

The term is also used for medicines (how long until half a dose has left your blood) and in finance and chemistry, but it was born in physics.

## The intuition: popcorn and coin flips

Imagine 1,000 coins. Every minute, flip them all and remove every one that lands heads. After a minute about 500 are left, after two minutes about 250, then about 125. You can't predict which coin will go next, but the *group* halves at a steady rate. The coin "half-life" is one minute.

[Radioactive](/guides/what-is-radioactivity) atoms behave exactly like that. Each unstable nucleus has a fixed chance of decaying in any second, regardless of its age or what's around it. You can't say when one atom will decay, but a large sample always halves in the same time.

## The formula

If you start with \(N_0\) atoms (or grams, or becquerels of activity), the amount left after time \(t\) is

\[ N = N_0\left(\tfrac{1}{2}\right)^{t/T_{1/2}} \]

where \(T_{1/2}\) is the half-life. The exponent \(t/T_{1/2}\) is just "how many half-lives have passed".

The same law is often written with the decay constant \(\lambda\):

\[ N = N_0 e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda} \approx \frac{0.693}{\lambda} \]

To solve for time, take [logarithms](/guides/what-is-a-logarithm): \(t = T_{1/2}\log_2\!\left(\dfrac{N_0}{N}\right)\).

## Some real half-lives

| Isotope | Half-life | Use |
|---|---|---|
| Technetium-99m | about 6 hours | medical imaging |
| Iodine-131 | about 8.02 days | thyroid treatment |
| Carbon-14 | about 5,730 years | radiocarbon dating |
| Uranium-238 | about 4.5 billion years | dating rocks |

## Worked examples

**Whole half-lives.** You have 100 g of an isotope with a half-life of 10 years. How much is left after 30 years?

1. Half-lives passed: \(30 / 10 = 3\).
2. \(100 \to 50 \to 25 \to 12.5\). So **12.5 g** remains, or \(100 \times (\tfrac{1}{2})^3 = 12.5\).

**Not a whole number.** A hospital has 100 mg of iodine-131 (half-life 8.02 days). How much is left after 20 days?

1. \(t / T_{1/2} = 20 / 8.02 \approx 2.49\).
2. \(N = 100 \times (0.5)^{2.49} \approx 17.8\ \text{mg}\).

**Carbon dating.** A piece of wood has 25% of the carbon-14 that living wood has. How old is it?

1. 25% is \(\tfrac{1}{4} = (\tfrac{1}{2})^2\), so two half-lives have passed.
2. Age \(= 2 \times 5{,}730 = 11{,}460\) years.

If the wood had 40% left instead: \(t = 5{,}730 \times \log_2(1/0.40) \approx 7{,}570\) years.

## How carbon dating works

Living things constantly take in carbon, including a tiny, steady fraction of radioactive carbon-14 made in the atmosphere. When they die, intake stops and the carbon-14 decays away. Measuring how much is left tells you how long ago the organism died. It works back to roughly 50,000 years. After that, too little carbon-14 remains to measure, and geologists switch to long-lived isotopes like uranium-238.

## Common mistakes

- **Thinking everything is gone after two half-lives.** Half, then half of what's left: after two half-lives a quarter remains.
- **Subtracting instead of halving.** Losing 50 g in the first half-life doesn't mean losing 50 g in the next. The second loss is 25 g.
- **Mixing units.** Keep \(t\) and \(T_{1/2}\) in the same unit (days with days, years with years).
- **Believing heat or pressure changes half-life.** For ordinary radioactive decay, half-life is essentially unaffected by temperature, pressure or chemistry.

## A short history

Henri Becquerel discovered radioactivity in 1896, and Marie and Pierre Curie went on to discover polonium and radium. Ernest Rutherford introduced the idea of half-life around 1907, after studying how the radioactivity of thorium samples fell off over time; with Frederick Soddy he showed that decay turns one element into another. Willard Libby developed radiocarbon dating in the late 1940s and won the 1960 Nobel Prize in Chemistry for it.

You can ask Marie Curie about measuring radioactivity, or Rutherford about how he discovered half-life, among Sippa's [Physics tutors](/app/explore?tag=Physics) and [Chemistry tutors](/app/explore?tag=Chemistry). For more on what's inside the nucleus, see [isotopes](/guides/what-is-an-isotope).

## Where half-life matters in real life

Half-life is not just an exam topic. It decides how long things stay dangerous, useful or detectable:

- **Medicine.** Technetium-99m, the most widely used tracer in medical imaging, has a half-life of about 6 hours. That is long enough to scan a patient and short enough that very little radiation remains a day later.
- **Nuclear waste.** Waste with long half-lives, such as plutonium-239 (about 24,000 years), has to be stored safely for many thousands of years. Short-lived isotopes in spent fuel become far less radioactive within decades.
- **Geology.** Uranium-lead and potassium-argon dating use half-lives of millions to billions of years to date rocks, which is how we know the Earth is about 4.5 billion years old.
- **Pharmacology.** Drugs have half-lives too. A medicine with a 6-hour half-life drops to about 6% of its peak after 24 hours (four half-lives), which is why some pills are taken several times a day.

## Practice problems

Try each one before reading the answer.

1. Cobalt-60 has a half-life of about 5.27 years. How much of an 80 g sample is left after 15.81 years?
   **Answer:** \(15.81 / 5.27 = 3\) half-lives, so \(80 \to 40 \to 20 \to 10\) g.
2. A sample drops from 64 mg to 4 mg in 12 hours. What is its half-life?
   **Answer:** \(64 \to 32 \to 16 \to 8 \to 4\) is four halvings, so \(T_{1/2} = 12 / 4 = 3\) hours.
3. Radon-222 has a half-life of 3.82 days. What fraction of it is left after 10 days?
   **Answer:** \((0.5)^{10/3.82} \approx 0.163\), about 16%.
4. What percentage of a sample remains after five half-lives?
   **Answer:** \((\tfrac{1}{2})^5 = \tfrac{1}{32} \approx 3.1\%\).

## Practise it with an AI tutor

> "Give me five half-life problems, starting with whole half-lives and ending with one that needs logarithms. Check my steps."
>
> "Explain why radioactive decay is random for one atom but predictable for a billion, using coin flips."
>
> "Quiz me on carbon dating: how it works, its limits, and a calculation."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from OpenStax Chemistry 2e and University Physics Vol. 3, with half-life values from standard nuclear data tables. Worked examples were recalculated in Python.",
  faq: [
    {
      q: "What is half-life in simple terms?",
      a: "It's how long it takes for half of something to decay or disappear. After each half-life, half of what was left remains.",
    },
    {
      q: "What is the formula for half-life?",
      a: "N = N₀ × (½)^(t/T), where N₀ is the starting amount, t is the time passed and T is the half-life. Equivalently T = ln 2 / λ.",
    },
    {
      q: "How much is left after 3 half-lives?",
      a: "One eighth, or 12.5%, of the original amount: ½ × ½ × ½ = ⅛.",
    },
    {
      q: "What is the half-life of carbon-14?",
      a: "About 5,730 years. That's why it can date organic remains up to roughly 50,000 years old.",
    },
    {
      q: "Does a substance ever fully decay?",
      a: "Mathematically the amount keeps halving and never reaches zero. In practice, after enough half-lives so few atoms remain that the last ones eventually decay.",
    },
    {
      q: "Who discovered half-life?",
      a: "Ernest Rutherford introduced the concept around 1907 while studying radioactive thorium.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e: Nuclear chemistry",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "Britannica: Half-life", url: "https://www.britannica.com/science/half-life-radioactivity" },
    {
      label: "Nobel Prize in Chemistry 1960: Willard F. Libby",
      url: "https://www.nobelprize.org/prizes/chemistry/1960/libby/facts/",
    },
  ],
  related: ["what-is-radioactivity", "what-is-an-isotope", "what-is-a-logarithm"],
};
