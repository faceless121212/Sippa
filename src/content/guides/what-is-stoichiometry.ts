import type { Guide } from "./types";

export const whatIsStoichiometry: Guide = {
  slug: "what-is-stoichiometry",
  kind: "explainer",
  title: "What Is Stoichiometry? A Clear Guide With Worked Examples",
  seoTitle: "What Is Stoichiometry? Explained With Examples",
  description:
    "Stoichiometry explained in plain language: what it means, the grams-to-moles-to-grams roadmap, a full worked example and the mistakes to avoid.",
  keyword: "what is stoichiometry",
  keywords: [
    "what is stoichiometry",
    "stoichiometry explained",
    "stoichiometry definition",
    "stoichiometry examples",
    "mole ratio",
    "how to do stoichiometry",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Stoichiometry sounds intimidating, but it's just chemistry's version of following a recipe. Once you see the roadmap, every problem looks the same.",
  body: String.raw`
## What is stoichiometry?

**Stoichiometry is the calculation of the amounts of reactants and products in a chemical reaction, using the ratios given by the balanced equation.** It answers questions like "If I burn 22 g of propane, how much carbon dioxide do I make?"

The word comes from the Greek *stoicheion* (element) and *metron* (measure). The German chemist Jeremias Benjamin Richter introduced the term in the 1790s.

## The intuition: a recipe

A pancake recipe calls for 2 eggs per 1 cup of flour. If you have 6 eggs, you know you need 3 cups of flour. You didn't weigh anything; you used a **ratio**.

A balanced chemical equation is a recipe written in **moles**. The coefficients are the ratio. Stoichiometry is using that ratio to scale up or down.

## The stoichiometry roadmap

Nearly every problem follows the same three moves:

\[ \text{grams of A} \xrightarrow{\;\div M_A\;} \text{moles of A} \xrightarrow{\;\text{mole ratio}\;} \text{moles of B} \xrightarrow{\;\times M_B\;} \text{grams of B} \]

1. **Grams to moles:** divide by the molar mass of what you're given.
2. **Moles to moles:** multiply by the ratio of coefficients, \( \dfrac{\text{coefficient of B}}{\text{coefficient of A}} \).
3. **Moles to grams:** multiply by the molar mass of what you want.

You can't skip the middle step. The equation only tells you about moles, never about grams directly.

## Worked example: burning propane

Propane burns in oxygen:

\[ \text{C}_3\text{H}_8 + 5\,\text{O}_2 \rightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O} \]

**How many grams of CO₂ form when 22.0 g of propane burns completely?**

**Step 1: grams of propane to moles.** The molar mass of C₃H₈ is 3(12.01) + 8(1.008) = 44.10 g/mol.

\[ n(\text{C}_3\text{H}_8) = \frac{22.0}{44.10} = 0.4989 \text{ mol} \]

**Step 2: mole ratio.** 1 mol of propane gives 3 mol of CO₂.

\[ n(\text{CO}_2) = 0.4989 \times \frac{3}{1} = 1.497 \text{ mol} \]

**Step 3: moles of CO₂ to grams.** The molar mass of CO₂ is 12.01 + 2(16.00) = 44.01 g/mol.

\[ m(\text{CO}_2) = 1.497 \times 44.01 = 65.9 \text{ g} \]

Burning 22 g of fuel makes about 66 g of CO₂, three times the mass. The extra mass comes from oxygen in the air. That's a nice reminder of why burning fuels adds so much CO₂ to the atmosphere.

The same roadmap tells you that the reaction needs about **79.8 g of O₂** and produces about **35.9 g of water**. Try those yourself as a check.

## Types of stoichiometry problems

- **Mass to mass**, like the example above.
- **Limiting reactant:** two reactants are given and you find which runs out first. See [limiting reactant](/guides/limiting-reactant).
- **Percent yield:** compare the theoretical amount with what you actually got. See [how to find percent yield](/guides/how-to-find-percent-yield).
- **Solution stoichiometry:** amounts are given as concentration × volume. See [how to calculate molarity](/guides/how-to-calculate-molarity).
- **Gas stoichiometry:** amounts come from gas volumes, using the ideal gas law.

## Common mistakes

- **Not balancing the equation first.** Every ratio after that is wrong.
- **Skipping moles.** Going straight from grams of A to grams of B with the coefficients gives nonsense.
- **Flipping the mole ratio.** Put the substance you *want* on top and the one you *have* on the bottom.
- **Using atomic mass instead of molecular mass.** Oxygen gas is O₂ (32.00 g/mol), not O (16.00 g/mol).
- **Rounding at every step.** Keep extra digits and round only at the end.

## Where stoichiometry comes from

Stoichiometry rests on two big 18th- and 19th-century ideas:

- **Antoine Lavoisier** showed by careful weighing that mass is conserved in chemical reactions.
- **John Dalton**'s atomic theory explained *why* elements combine in fixed whole-number ratios.

Later, **Amedeo Avogadro**'s hypothesis led to the mole, which links the mass you can weigh to the number of particles. You can quiz AI portrayals of Lavoisier, Dalton and Avogadro in Sippa's [Chemistry tutors](/app/explore?tag=Chemistry).

## Worked example 2: mass to gas volume

Heating calcium carbonate releases carbon dioxide:

\[ \text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2 \]

How many litres of CO₂ come from **10.0 g of CaCO₃**, measured at 0 °C and 1 atm?

**Step 1: grams to moles.** The molar mass of CaCO₃ is 100.09 g/mol.

\[ n(\text{CaCO}_3) = \frac{10.0}{100.09} = 0.0999 \text{ mol} \]

**Step 2: mole ratio.** The ratio is 1 : 1, so 0.0999 mol of CO₂ forms.

**Step 3: moles to litres.** At 0 °C and 1 atm, one mole of an ideal gas takes up about 22.4 L.

\[ V = 0.0999 \times 22.4 = 2.24 \text{ L} \]

Notice the roadmap didn't change: you still go through moles in the middle. Only the last conversion factor is different. (Some textbooks define standard conditions at 1 bar, where the molar volume is about 22.7 L, so check which one your course uses.)

## A quick checklist

Before you start any stoichiometry problem:

1. Is the equation **balanced**? If not, balance it first ([how to balance chemical equations](/guides/how-to-balance-chemical-equations)).
2. Write down what you're **given** and what you're **asked for**, with units.
3. Convert the given amount to **moles**.
4. Use the **coefficients** to get moles of the substance you want.
5. Convert to the units the question asks for.
6. Check that the answer is **sensible** and has the right [significant figures](/guides/significant-figures-rules).

## Practice problems

1. In \( \text{N}_2 + 3\text{H}_2 \rightarrow 2\text{NH}_3 \), how many moles of ammonia form from 6.0 mol of H₂?
2. In \( 2\text{Na} + \text{Cl}_2 \rightarrow 2\text{NaCl} \), what mass of NaCl forms from 4.60 g of sodium?
3. In \( \text{C}_3\text{H}_8 + 5\text{O}_2 \rightarrow 3\text{CO}_2 + 4\text{H}_2\text{O} \), how many moles of CO₂ form when 2.00 mol of O₂ react completely?

**Answers:** (1) \( 6.0 \times \frac{2}{3} = 4.0 \) mol. (2) \( \frac{4.60}{22.99} = 0.200 \) mol Na, which gives 0.200 mol NaCl, and \( 0.200 \times 58.44 = 11.7 \) g. (3) \( 2.00 \times \frac{3}{5} = 1.20 \) mol.

## Practise it with an AI tutor

> "Give me a grams-to-grams stoichiometry problem. Make me say each step of the roadmap out loud before I calculate."

> "I keep flipping the mole ratio. Ask me questions until I can explain which number goes on top and why."

> "Write three stoichiometry problems about real-world reactions (combustion, rusting, baking soda and vinegar) and check my answers."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard general-chemistry definitions (OpenStax Chemistry 2e, chapter 4). The worked example's arithmetic was checked numerically with IUPAC atomic weights.",
  faq: [
    {
      q: "What is stoichiometry in simple terms?",
      a: "It is using the ratios in a balanced chemical equation to calculate how much of each substance reacts or forms, like scaling a recipe.",
    },
    {
      q: "What are the steps of stoichiometry?",
      a: "Convert grams of the known substance to moles, use the mole ratio from the balanced equation, then convert moles of the unknown substance back to grams.",
    },
    {
      q: "What is a mole ratio?",
      a: "The ratio of coefficients for two substances in a balanced equation. In C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, the ratio of propane to CO₂ is 1 : 3.",
    },
    {
      q: "Why do we need moles in stoichiometry?",
      a: "Balanced equations describe numbers of particles, and moles count particles. Masses only become comparable after converting them to moles.",
    },
    {
      q: "Is stoichiometry hard?",
      a: "It feels hard at first because it combines several skills, but nearly every problem follows the same grams → moles → moles → grams roadmap. Practice makes it routine.",
    },
    {
      q: "Who invented stoichiometry?",
      a: "The term was introduced by the German chemist Jeremias Benjamin Richter in the 1790s, building on Lavoisier's law of conservation of mass.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "Britannica: Stoichiometry", url: "https://www.britannica.com/science/stoichiometry" },
    { label: "IUPAC", url: "https://iupac.org" },
  ],
  related: ["limiting-reactant", "how-to-find-percent-yield", "how-to-balance-chemical-equations"],
};
