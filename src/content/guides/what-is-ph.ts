import type { Guide } from "./types";

export const whatIsPh: Guide = {
  slug: "what-is-ph",
  kind: "explainer",
  title: "What Is pH? The pH Scale, Formula and How to Calculate It",
  seoTitle: "What Is pH? The pH Scale and Formula Explained",
  description:
    "What is pH? The 0–14 pH scale, acids vs bases, the formula pH = −log[H⁺], worked calculations, everyday examples and common mistakes, explained simply.",
  keyword: "what is ph",
  keywords: [
    "what is ph",
    "ph scale",
    "ph formula",
    "how to calculate ph",
    "acids and bases",
    "what does ph stand for",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "pH tells you how acidic or basic something is, from lemon juice to bleach to your own blood. Here's what the number means and how to calculate it.",
  body: String.raw`
## What is pH?

**pH is a number that measures how acidic or basic a water-based solution is. It's based on the concentration of hydrogen ions: below 7 is acidic, 7 is neutral and above 7 is basic (alkaline).**

The scale usually runs from 0 to 14 at 25 °C. Lemon juice is around pH 2, pure water is 7, and household bleach is around 12 to 13. The "p" comes from the German *Potenz*, "power", and "H" stands for hydrogen, so pH is often read as "the power of hydrogen".

## The intuition: a scale of tens

The key thing about pH is that **each step is a factor of ten**. A solution at pH 3 is ten times more acidic than one at pH 4, and a hundred times more acidic than one at pH 5. So the difference between pH 2 and pH 6 is not "a bit more acidic" but ten thousand times.

That's because pH is a [logarithm](/guides/what-is-a-logarithm). Hydrogen-ion concentrations range over many powers of ten, from about 1 mol/L in strong acid to \(10^{-14}\) mol/L in strong base. Taking the logarithm squeezes that huge range into a friendly 0 to 14.

## Some everyday pH values

| Substance | Approximate pH |
|---|---|
| Stomach acid | 1.5–3.5 |
| Lemon juice | about 2 |
| Coffee | about 5 |
| Pure water (25 °C) | 7 |
| Human blood | 7.35–7.45 |
| Baking soda solution | about 8–9 |
| Household ammonia | about 11 |
| Bleach | about 12–13 |

## The formula

pH is the negative base-10 logarithm of the hydrogen-ion concentration, in moles per litre ([molarity](/guides/how-to-calculate-molarity)):

\[ \text{pH} = -\log_{10}[\text{H}^+] \]

To go backwards, \([\text{H}^+] = 10^{-\text{pH}}\).

There's a matching scale for hydroxide ions, \(\text{pOH} = -\log_{10}[\text{OH}^-]\). In water at 25 °C, the two are linked:

\[ \text{pH} + \text{pOH} = 14 \]

because water's ion product is \(K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14}\) at that temperature.

## Worked examples

**A strong acid.** 0.001 M hydrochloric acid fully dissociates, so \([\text{H}^+] = 1 \times 10^{-3}\) M.

1. \(\text{pH} = -\log_{10}(10^{-3}) = 3\).

**A concentration that isn't a power of ten.** \([\text{H}^+] = 2.5 \times 10^{-4}\) M.

1. \(\log_{10}(2.5 \times 10^{-4}) = \log_{10} 2.5 + (-4) \approx 0.398 - 4 = -3.602\).
2. \(\text{pH} \approx 3.60\).

**A strong base.** 0.01 M sodium hydroxide gives \([\text{OH}^-] = 10^{-2}\) M.

1. \(\text{pOH} = 2\).
2. \(\text{pH} = 14 - 2 = 12\).

**Back to concentration.** A solution has pH 5. Then \([\text{H}^+] = 10^{-5}\) M, a hundred times less than at pH 3.

## Common mistakes

- **Forgetting the minus sign.** \(\log_{10}(10^{-3}) = -3\), so pH = +3. A negative answer for a normal acid means you dropped the sign.
- **Treating the scale as linear.** pH 4 is not "twice as acidic" as pH 8; it's 10,000 times more.
- **Using pH + pOH = 14 at any temperature.** It's exact only at 25 °C. At body temperature neutral water is about pH 6.8, and it's still neutral.
- **Assuming weak acids fully dissociate.** For acetic acid (vinegar), \([\text{H}^+]\) is much smaller than the acid concentration; you need its \(K_a\). That's also how a [buffer](/guides/what-is-a-buffer-in-chemistry) keeps pH steady.
- **Thinking pH can't go below 0 or above 14.** Very concentrated strong acids can have negative pH; the 0–14 range is just the common one.

## A short history

The Danish chemist Søren Sørensen introduced the pH scale in 1909 while working at the Carlsberg Laboratory in Copenhagen, where controlling acidity mattered for studying enzymes in brewing. The theory of acids and bases behind it goes back to Svante Arrhenius in the 1880s, and to Antoine Lavoisier, who wrongly believed all acids contained oxygen (the name *oxygène* means "acid-maker"). Humphry Davy later showed that hydrochloric acid contains no oxygen, pointing chemists towards hydrogen instead.

You can ask Lavoisier or Davy about the acid debate on Sippa: both are among the [Chemistry tutors](/app/explore?tag=Chemistry).

## How pH is measured

There are three common ways, from rough to precise:

- **Litmus paper** only tells you acid or base: blue litmus turns red in acid, red litmus turns blue in base.
- **Universal indicator** is a mixture of dyes that changes through a rainbow of colours, from red (strongly acidic) through green (neutral) to purple (strongly basic). It gives a pH to within about one unit.
- **A pH meter** uses a glass electrode whose voltage depends on the hydrogen-ion concentration. A calibrated meter reads to 0.01 pH units or better.

## Why pH matters

- **Your blood** is held between about 7.35 and 7.45. Your body uses [buffers](/guides/what-is-a-buffer-in-chemistry), mainly the carbonic acid and bicarbonate system, to keep it there; straying outside that range is a medical emergency.
- **Your stomach** runs at about pH 1.5–3.5, acidic enough to help digest food and kill many microbes.
- **The ocean** has a surface pH of about 8.1. It has fallen by roughly 0.1 since the industrial revolution as it absorbs carbon dioxide. Because pH is logarithmic, that small-looking change is about a 25–30% rise in hydrogen-ion concentration.
- **Soil** pH decides which plants thrive. Blueberries like acidic soil around 4.5–5.5; most vegetables prefer near-neutral soil.
- **Swimming pools** are kept around 7.2–7.8 so the chlorine works and swimmers' eyes don't sting.

## Practice problems

1. What is the pH of a solution with \([\text{H}^+] = 1 \times 10^{-2}\) M?
2. What is \([\text{H}^+]\) at pH 4.5?
3. A solution has a pOH of 3. What is its pH at 25 °C?
4. What is the pH of 0.050 M HCl?

**Answers:** (1) 2. (2) \( 10^{-4.5} \approx 3.2 \times 10^{-5} \) M. (3) \( 14 - 3 = 11 \). (4) \( -\log_{10}(0.050) \approx 1.30 \).

## Practise it with an AI tutor

> "Give me eight pH, pOH and [H⁺] conversion problems, mixing strong acids and bases, and check each step without giving away the answer."
>
> "Explain why the pH scale is logarithmic using an example from my kitchen."
>
> "Quiz me on everyday substances: I'll guess the pH, you tell me how close I was and why."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from OpenStax Chemistry 2e (acid-base equilibria) and Britannica. Every calculation was checked with Python; everyday pH values are typical published ranges and vary by sample.",
  faq: [
    {
      q: "What is pH in simple terms?",
      a: "pH is a number from about 0 to 14 that shows how acidic or basic a solution is. Below 7 is acidic, 7 is neutral and above 7 is basic.",
    },
    {
      q: "What does pH stand for?",
      a: 'It\'s usually read as "power of hydrogen", from the German Potenz. It measures hydrogen-ion concentration on a log scale.',
    },
    {
      q: "How do you calculate pH?",
      a: "pH = −log₁₀[H⁺], where [H⁺] is the hydrogen-ion concentration in mol/L. For example, [H⁺] = 0.001 M gives pH 3.",
    },
    {
      q: "Is pH 7 neutral?",
      a: "Yes, at 25 °C. Pure water at that temperature has equal H⁺ and OH⁻ concentrations of 10⁻⁷ M.",
    },
    {
      q: "Is a lower pH more acidic?",
      a: "Yes. Each step down the scale is ten times more acidic, so pH 2 is 100 times more acidic than pH 4.",
    },
    {
      q: "What is the pH of human blood?",
      a: "Normally 7.35 to 7.45, slightly basic. The body uses buffers to keep it in that narrow range.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e: Acid-base equilibria",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "Britannica: pH", url: "https://www.britannica.com/science/pH" },
    {
      label: "Khan Academy: Acids, bases and pH",
      url: "https://www.khanacademy.org/science/chemistry/acids-and-bases-topic",
    },
  ],
  related: [
    "acids-and-bases",
    "what-is-a-buffer-in-chemistry",
    "how-to-calculate-molarity",
    "what-is-a-logarithm",
  ],
};
