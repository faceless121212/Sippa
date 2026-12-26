import type { Guide } from "./types";

export const limitingReactant: Guide = {
  slug: "limiting-reactant",
  kind: "explainer",
  title: "Limiting Reactant: What It Is and How to Find It (With Examples)",
  seoTitle: "Limiting Reactant: How to Find It, Step by Step",
  description:
    "What a limiting reactant is, a fool-proof four-step method to find it, a fully worked example, and the mistakes that cost students marks.",
  keyword: "limiting reactant",
  keywords: [
    "limiting reactant",
    "limiting reagent",
    "how to find limiting reactant",
    "limiting reactant example",
    "excess reactant",
    "limiting reactant definition",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "The limiting reactant is the ingredient that runs out first and decides how much product you can make. Here's how to find it every time.",
  body: String.raw`
## What is a limiting reactant?

**The limiting reactant (or limiting reagent) is the reactant that is used up first in a chemical reaction, so it determines the maximum amount of product that can form.** Any other reactant left over is called the **excess reactant**.

Most reactions in a lab or a factory don't start with reactants in exactly the right ratio. One of them always runs out first, and the moment it does, the reaction stops, however much of the others is left.

## The sandwich intuition

Say a sandwich needs 2 slices of bread and 1 slice of cheese. You have 10 slices of bread and 3 slices of cheese.

- The bread is enough for 5 sandwiches.
- The cheese is enough for only 3.

You can make **3 sandwiches**. Cheese is the limiting ingredient, and you have 4 slices of bread left over (the excess).

Chemistry works the same way. The catch is that you have to count in **moles**, not grams, because a balanced equation gives ratios of particles, not ratios of mass.

## How to find the limiting reactant: four steps

1. **Balance the equation.** The coefficients give the mole ratio.
2. **Convert every reactant to moles** using its molar mass: \( n = \dfrac{m}{M} \).
3. **Divide each reactant's moles by its coefficient.** The smallest result belongs to the limiting reactant.
4. **Use the limiting reactant to calculate the product** (and, if asked, how much of the excess reactant is left).

Step 3 is a shortcut that compares every reactant on equal terms. Another way to do the same thing is to ask, "How much of reactant B would I need to use up all of A?" and compare that with what you have.

## Worked example: making water

Hydrogen burns in oxygen:

\[ 2\,\text{H}_2 + \text{O}_2 \rightarrow 2\,\text{H}_2\text{O} \]

You react **10.0 g of hydrogen** with **64.0 g of oxygen**. Which is limiting, and how much water forms?

**Step 1: the equation is balanced.** The mole ratio is 2 H₂ : 1 O₂ : 2 H₂O.

**Step 2: convert to moles.** Molar masses are H₂ = 2.016 g/mol and O₂ = 32.00 g/mol.

\[ n(\text{H}_2) = \frac{10.0}{2.016} = 4.96 \text{ mol} \qquad n(\text{O}_2) = \frac{64.0}{32.00} = 2.00 \text{ mol} \]

**Step 3: divide by the coefficients.**

\[ \text{H}_2: \frac{4.96}{2} = 2.48 \qquad \text{O}_2: \frac{2.00}{1} = 2.00 \]

Oxygen gives the smaller number, so **oxygen is the limiting reactant**. Check it the long way: using up all 4.96 mol of H₂ would need 2.48 mol of O₂, and you only have 2.00 mol.

**Step 4: calculate the product from oxygen.** Each mole of O₂ makes 2 moles of water:

\[ n(\text{H}_2\text{O}) = 2 \times 2.00 = 4.00 \text{ mol} \]
\[ m(\text{H}_2\text{O}) = 4.00 \times 18.02 = 72.1 \text{ g} \]

**Excess left over:** the 2.00 mol of O₂ uses 4.00 mol of H₂, so 4.96 − 4.00 = 0.96 mol of H₂ remains. That's about **1.94 g of hydrogen** unreacted.

Notice that hydrogen was the smaller *mass* (10 g against 64 g) but it was **not** the limiting reactant. That's the most common trap in this topic.

## Common mistakes

- **Comparing grams instead of moles.** Mass tells you nothing until you divide by molar mass.
- **Forgetting the coefficients.** Fewer moles doesn't automatically mean limiting; 2.00 mol of O₂ against 4.96 mol of H₂ only looks limiting after you account for the 2:1 ratio.
- **Using an unbalanced equation.** Every ratio after that is wrong.
- **Calculating the product from the excess reactant.** It gives an answer that's too big, which is impossible.
- **Rounding too early.** Keep at least four significant figures until the last step.

## Why it matters outside the exam

Industrial chemists choose which reactant to put in excess on purpose. They usually make the cheapest or easiest-to-remove reactant the excess one, so the expensive one is fully used up. In the Haber process, for example, conditions are tuned around the ratio of nitrogen to hydrogen. Limiting reactants are also the starting point for **theoretical yield** and **percent yield**. See [how to find percent yield](/guides/how-to-find-percent-yield).

## A little history

Thinking in fixed ratios goes back to the founders of quantitative chemistry. **Antoine Lavoisier** showed in the late 1700s that mass is conserved in reactions. **John Dalton** argued that elements combine in simple whole-number ratios of atoms, and **Amedeo Avogadro**'s ideas led to the mole as a way to count particles. You can ask AI portrayals of all three about their discoveries in Sippa's [Chemistry tutors](/app/explore?tag=Chemistry).

## Worked example 2: aluminium and chlorine

When the reactants have different molar masses, comparing grams directly is a trap. Aluminium reacts with chlorine gas:

\[ 2\text{Al} + 3\text{Cl}_2 \rightarrow 2\text{AlCl}_3 \]

You have **10.0 g of Al** and **30.0 g of Cl₂**. Which is limiting, and how much AlCl₃ can form?

**Step 1: convert to moles.**

\[ n(\text{Al}) = \frac{10.0}{26.98} = 0.3706 \text{ mol} \qquad n(\text{Cl}_2) = \frac{30.0}{70.90} = 0.4231 \text{ mol} \]

**Step 2: compare with the ratio.** The equation needs 3 mol of Cl₂ for every 2 mol of Al. To use up all the aluminium you'd need:

\[ 0.3706 \times \frac{3}{2} = 0.556 \text{ mol Cl}_2 \]

You only have 0.4231 mol, so **chlorine is the limiting reactant**, even though you have three times as many grams of it.

**Step 3: product from the limiting reactant.**

\[ n(\text{AlCl}_3) = 0.4231 \times \frac{2}{3} = 0.2821 \text{ mol} \]

With a molar mass of 133.33 g/mol, that's \( 0.2821 \times 133.33 = 37.6 \) g of AlCl₃.

**Step 4: excess left over.** The reaction uses \( 0.2821 \) mol of Al, which is \( 0.2821 \times 26.98 = 7.61 \) g. So \( 10.0 - 7.61 = 2.39 \) g of aluminium is left unreacted.

Once you know the theoretical yield, you can compare it with what you actually collect to find the [percent yield](/guides/how-to-find-percent-yield).

## Practise it with an AI tutor

> "Give me a limiting reactant problem with two reactants given in grams. Don't solve it. Let me try, then check each step and tell me where I went wrong."

> "I keep picking the reactant with the smaller mass as limiting. Ask me questions that show me why that's wrong."

> "Quiz me on five limiting reactant problems, getting harder, and include one where I also need the mass of excess reactant left over."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard general-chemistry definitions (OpenStax Chemistry 2e, chapter 4). The worked example's arithmetic was checked numerically, using IUPAC standard atomic weights.",
  faq: [
    {
      q: "How do you find the limiting reactant?",
      a: "Balance the equation, convert each reactant to moles, divide each by its coefficient in the equation, and the reactant with the smallest result is limiting.",
    },
    {
      q: "Is the limiting reactant the one with the smallest mass?",
      a: "Not necessarily. You must compare moles adjusted for the coefficients in the balanced equation. In 2H₂ + O₂ → 2H₂O, 10 g of hydrogen against 64 g of oxygen makes oxygen limiting.",
    },
    {
      q: "What is the difference between a limiting reactant and an excess reactant?",
      a: "The limiting reactant is fully used up and sets the amount of product. The excess reactant is left over when the reaction stops.",
    },
    {
      q: "Is limiting reactant the same as limiting reagent?",
      a: "Yes. The two terms mean the same thing and are used interchangeably.",
    },
    {
      q: "How do you calculate how much excess reactant is left?",
      a: "Use the limiting reactant's moles and the mole ratio to find how much excess reactant is consumed, then subtract that from the starting amount.",
    },
    {
      q: "Can there be no limiting reactant?",
      a: "Only if the reactants are present in exactly the stoichiometric ratio. Then they run out at the same time, which is rare in practice.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "IUPAC standard atomic weights", url: "https://iupac.org" },
    { label: "Khan Academy: Chemistry", url: "https://www.khanacademy.org/science/chemistry" },
  ],
  related: ["how-to-find-percent-yield", "what-is-stoichiometry", "how-to-balance-chemical-equations"],
};
