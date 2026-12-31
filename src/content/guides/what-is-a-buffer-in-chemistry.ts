import type { Guide } from "./types";

export const whatIsABufferInChemistry: Guide = {
  slug: "what-is-a-buffer-in-chemistry",
  kind: "explainer",
  title: "What Is a Buffer in Chemistry? How Buffers Resist pH Change",
  seoTitle: "What Is a Buffer in Chemistry? Definition + Examples",
  description:
    "What a buffer is, why it resists changes in pH, the Henderson–Hasselbalch equation, and a worked example with acetic acid and acetate, step by step.",
  keyword: "what is a buffer in chemistry",
  keywords: [
    "what is a buffer in chemistry",
    "buffer solution",
    "buffer definition chemistry",
    "henderson hasselbalch equation",
    "how do buffers work",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Your blood stays within a narrow pH range even when you exercise hard or eat something acidic. The reason is a buffer.",
  body: String.raw`
## The short answer

**A buffer is a solution that resists changes in pH when small amounts of acid or base are added.** It's made from a **weak acid and its conjugate base** (such as acetic acid and acetate) or a **weak base and its conjugate acid** (such as ammonia and ammonium).

The acid half neutralises any base you add, and the base half neutralises any acid. The pH still moves, but only a little.

## The intuition

Think of a buffer as a shock absorber. Add a few drops of strong acid to pure water and the pH can crash from 7 to 2. Add the same drops to a buffer and the pH might move by a tenth of a unit.

The reason is that the buffer has a reserve of both "acid-catchers" and "base-catchers" waiting in the solution. Pure water has neither. To make sense of the numbers, it helps to know [what pH is](/guides/what-is-ph) first: each pH unit is a tenfold change in hydrogen-ion concentration.

## How a buffer works

Take the acetic acid buffer. Acetic acid (written HA, or CH₃COOH) is weak, so it only partly ionises:

\[ \text{CH}_3\text{COOH} \rightleftharpoons \text{H}^+ + \text{CH}_3\text{COO}^- \]

A buffer contains a lot of *both* sides of this equilibrium, usually made by mixing acetic acid with sodium acetate.

- **Add acid (H⁺):** acetate ions grab it and turn into acetic acid. CH₃COO⁻ + H⁺ → CH₃COOH. The H⁺ is used up, so pH barely drops.
- **Add base (OH⁻):** acetic acid gives up a proton to neutralise it. CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. The OH⁻ is used up, so pH barely rises.

The strong acid or base is converted into the weak one, which affects pH far less.

## The Henderson–Hasselbalch equation

The pH of a buffer depends on the acid's strength (its \( pK_a \)) and the ratio of base to acid:

\[ \text{pH} = pK_a + \log_{10}\left(\frac{[\text{A}^-]}{[\text{HA}]}\right) \]

Two things follow straight away:

- When \( [\text{A}^-] = [\text{HA}] \), the log term is zero, so **pH = pKa**. That's where a buffer works best.
- A buffer works well roughly within **pKa ± 1**, where the ratio stays between 1:10 and 10:1.

So to choose a buffer for a target pH, pick a weak acid whose pKa is close to it. Acetic acid (pKa about 4.76 at 25 °C) suits pH 4–6; the phosphate pair H₂PO₄⁻/HPO₄²⁻ (pKa about 7.2) suits pH near 7.

## Worked example

**Problem:** A 1.00 L buffer contains 0.10 mol of acetic acid and 0.15 mol of sodium acetate. The pKa of acetic acid is 4.76. Find the pH, then find the new pH after adding 0.010 mol of HCl.

**Step 1: starting pH.**

\[ \text{pH} = 4.76 + \log_{10}\left(\frac{0.15}{0.10}\right) = 4.76 + 0.18 = 4.94 \]

**Step 2: what the HCl does.** The added H⁺ reacts with acetate, converting it to acetic acid, mole for mole:

- acetate: 0.15 − 0.010 = 0.14 mol
- acetic acid: 0.10 + 0.010 = 0.11 mol

**Step 3: new pH.**

\[ \text{pH} = 4.76 + \log_{10}\left(\frac{0.14}{0.11}\right) = 4.76 + 0.10 = 4.86 \]

The pH fell by only 0.08. For comparison, 0.010 mol of HCl in 1.00 L of pure water would give \( [\text{H}^+] = 0.010 \) M, so a pH of 2.00, a drop of 5 units.

Because both quantities are in the same volume, you can use moles directly in the ratio; the volume cancels.

## Buffers in real life

- **Blood** is held between about pH 7.35 and 7.45, mainly by the carbonic acid–bicarbonate buffer. Small departures outside that range are a medical emergency.
- **Biology labs** use buffers (phosphate, Tris, HEPES) so enzymes and cells stay at the pH they need.
- **Food and drink**: citric acid and citrate buffer soft drinks and sweets.
- **Swimming pools and shampoos** are buffered to protect skin, eyes and equipment.

## Common mistakes

- **Thinking a buffer keeps pH perfectly constant.** It reduces the change; it doesn't stop it.
- **Using a strong acid as the buffer acid.** HCl and NaCl don't make a buffer because Cl⁻ is far too weak a base to absorb H⁺.
- **Forgetting buffer capacity.** Add more acid than the buffer has base and it's overwhelmed; the pH then drops sharply.
- **Plugging the ratio in upside down.** It's base over acid: [A⁻]/[HA].
- **Mixing up Ka and pKa.** pKa = −log₁₀Ka. A smaller pKa means a stronger acid.

## A little history

The idea that some solutions resist pH change came from physiology. American biochemist **Lawrence J. Henderson** described the equilibrium in 1908, and Danish physician **Karl Albert Hasselbalch** rewrote it in logarithmic form in 1916, using the pH scale that Danish chemist **Søren Sørensen** had introduced in 1909. Much earlier, **Louis Pasteur**'s work on fermentation showed how sensitive living chemistry is to its conditions; you can ask an AI portrayal of him in Sippa's [Chemistry tutors](/app/explore?tag=Chemistry).

## Practise it with an AI tutor

> "Give me a buffer problem with acetic acid and acetate. Let me calculate the pH, then add some NaOH and ask me for the new pH. Check each step."

> "Explain why HCl and NaCl don't make a buffer but acetic acid and sodium acetate do. Then test me with three pairs."

> "Ask me which weak acid I should choose to make a buffer at pH 7.4, and make me explain why."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard general-chemistry treatment of acid–base equilibria (OpenStax Chemistry 2e, chapter 14). The worked example was checked numerically; the pKa of acetic acid is the commonly tabulated value at 25 °C.",
  faq: [
    {
      q: "What is a buffer in chemistry in simple terms?",
      a: "A solution that keeps its pH nearly steady when you add a little acid or base, because it contains both a weak acid and its conjugate base.",
    },
    {
      q: "What is an example of a buffer?",
      a: "A mixture of acetic acid and sodium acetate, or the carbonic acid and bicarbonate system that keeps human blood near pH 7.4.",
    },
    {
      q: "How do you calculate the pH of a buffer?",
      a: "Use the Henderson–Hasselbalch equation: pH = pKa + log([A⁻]/[HA]), where A⁻ is the conjugate base and HA is the weak acid.",
    },
    {
      q: "Can a strong acid make a buffer?",
      a: "No. A strong acid's conjugate base is too weak to absorb added H⁺, so the pair cannot resist pH change.",
    },
    {
      q: "What is buffer capacity?",
      a: "How much acid or base a buffer can absorb before its pH changes sharply. More concentrated buffers have a larger capacity.",
    },
    {
      q: "Why is blood a buffer?",
      a: "Cells and enzymes only work in a narrow pH range. The bicarbonate buffer, helped by breathing and the kidneys, keeps blood between about 7.35 and 7.45.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "Britannica: Buffer (chemistry)", url: "https://www.britannica.com/science/buffer-chemistry" },
    { label: "Khan Academy: Chemistry", url: "https://www.khanacademy.org/science/chemistry" },
  ],
  related: [
    "what-is-ph",
    "chemical-equilibrium",
    "acids-and-bases",
    "how-to-calculate-molarity",
    "is-chemistry-hard",
  ],
};
