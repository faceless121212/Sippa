import type { Guide } from "./types";

export const howToFindPercentYield: Guide = {
  slug: "how-to-find-percent-yield",
  kind: "explainer",
  title: "How to Find Percent Yield: Formula and Worked Example",
  seoTitle: "How to Find Percent Yield (Formula + Example)",
  description:
    "Percent yield explained: the formula, how to work out theoretical yield first, a full worked example, and why yields are almost never 100%.",
  keyword: "how to find percent yield",
  keywords: [
    "how to find percent yield",
    "percent yield formula",
    "how to calculate percent yield",
    "theoretical yield",
    "actual yield",
    "percentage yield",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Percent yield compares what you actually made with the most you could have made. The hard part is the theoretical yield, so that's where we'll focus.",
  body: String.raw`
## What is percent yield?

**Percent yield is the actual amount of product you obtained divided by the theoretical maximum, times 100.** It tells you how efficient a reaction was in practice.

\[ \text{percent yield} = \frac{\text{actual yield}}{\text{theoretical yield}} \times 100\% \]

- The **actual yield** is what you measured at the end, usually given in the question or weighed in the lab.
- The **theoretical yield** is what the balanced equation says you *should* get if every bit of the limiting reactant turned into product.

## The intuition: baking cookies

A recipe says it makes 24 cookies. You burn three and eat two straight off the tray, so you end with 19. Your "percent yield" is 19 ÷ 24 × 100 ≈ 79%.

The recipe is the theoretical yield, the tray is the actual yield. Chemistry works the same way, except the "recipe" comes from stoichiometry.

## How to find percent yield: four steps

1. **Write and balance the equation.**
2. **Find the limiting reactant** and convert it to moles. If only one reactant is given, or the others are "in excess", that one is limiting.
3. **Calculate the theoretical yield.** Use the mole ratio to get moles of product, then multiply by the product's molar mass.
4. **Divide actual by theoretical and multiply by 100.**

## Worked example: heating limestone

Heating calcium carbonate gives calcium oxide (quicklime) and carbon dioxide:

\[ \text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2 \]

A student heats **50.0 g of CaCO₃** and collects **25.0 g of CaO**. What is the percent yield?

**Step 1: the equation is balanced** (1 : 1 : 1).

**Step 2: moles of CaCO₃.** The molar mass is 40.08 + 12.01 + 3(16.00) = 100.09 g/mol.

\[ n(\text{CaCO}_3) = \frac{50.0}{100.09} = 0.4996 \text{ mol} \]

**Step 3: theoretical yield of CaO.** The ratio is 1 : 1, so 0.4996 mol of CaO could form. Its molar mass is 40.08 + 16.00 = 56.08 g/mol.

\[ m(\text{CaO}) = 0.4996 \times 56.08 = 28.0 \text{ g} \]

**Step 4: percent yield.**

\[ \frac{25.0}{28.0} \times 100\% = 89.2\% \]

## Why is percent yield less than 100%?

In real reactions you almost always get less than the theoretical amount:

- **Incomplete reactions.** Many reactions reach equilibrium and never fully finish.
- **Side reactions.** Some reactant turns into unwanted by-products.
- **Losses when handling.** Product sticks to glassware, filter paper or the stirring rod.
- **Purification losses.** Recrystallising a product to make it pure throws some away.

## What if the yield is over 100%?

That signals an error, not a miracle. The usual causes are:

- the product is still **wet** (water adds mass)
- **impurities** or unreacted starting material are mixed in
- a calculation slip, often using the wrong reactant as limiting

## Common mistakes

- **Dividing the wrong way round.** It's actual ÷ theoretical. The answer should normally be below 100%.
- **Calculating the theoretical yield from the excess reactant.** Always use the limiting reactant (see [limiting reactant](/guides/limiting-reactant)).
- **Comparing grams of reactant with grams of product.** You need the mole ratio from the equation in between.
- **Mixing units.** If the actual yield is in grams, the theoretical yield must be in grams too.

## Why chemists care

In a research lab, a 60% yield on a hard synthesis can be excellent. In industry, a few percent can mean millions in cost and waste, which is why green chemistry also tracks **atom economy**: how much of the reactants' mass ends up in the product you want.

The principle underneath all of this, that mass is neither created nor destroyed, was established by **Antoine Lavoisier** in the 18th century through careful weighing. You can ask an AI portrayal of Lavoisier how he did it in Sippa's [Chemistry tutors](/app/explore?tag=Chemistry).

## Worked example 2: making water

Hydrogen burns in oxygen to make water:

\[ 2\text{H}_2 + \text{O}_2 \rightarrow 2\text{H}_2\text{O} \]

A student burns **4.00 g of H₂** in excess oxygen and collects **30.0 g of water**. What is the percent yield?

**Step 1: moles of H₂.** The molar mass of H₂ is 2.016 g/mol.

\[ n(\text{H}_2) = \frac{4.00}{2.016} = 1.984 \text{ mol} \]

**Step 2: theoretical yield.** The ratio of H₂ to H₂O is 2 : 2, so 1.984 mol of water could form. Water's molar mass is 18.02 g/mol.

\[ m(\text{H}_2\text{O}) = 1.984 \times 18.02 = 35.75 \text{ g} \]

**Step 3: percent yield.**

\[ \frac{30.0}{35.75} \times 100\% = 83.9\% \]

Because oxygen was in excess, hydrogen was the [limiting reactant](/guides/limiting-reactant). Always base the theoretical yield on the limiting reactant, never on the one in excess.

## Yield over several steps

Real syntheses, such as making a medicine, often take many steps. The overall yield is the **product** of the step yields, written as decimals, not their average.

A three-step synthesis with yields of 90%, 85% and 70%:

\[ 0.90 \times 0.85 \times 0.70 = 0.5355 \approx 53.6\% \]

Even though every step looks respectable, barely half the material survives. This is why chemists work so hard to shorten routes and improve the worst step: a 20-step route at 90% per step keeps only about 12% of the material.

## Practice problems

1. The theoretical yield is 12.0 g and you collect 9.6 g. What is the percent yield?
2. A reaction normally gives 92% yield. If the theoretical yield is 40.0 g, how much product do you expect to collect?
3. A two-step synthesis has yields of 80% and 60%. What is the overall yield?

**Answers:** (1) \( \frac{9.6}{12.0} \times 100\% = 80.0\% \). (2) \( 0.92 \times 40.0 = 36.8 \) g. (3) \( 0.80 \times 0.60 = 0.48 \), so 48%.

## Practise it with an AI tutor

> "Give me a percent yield problem where I first have to find the limiting reactant. Don't give the answer until I've tried."

> "My yield came out at 112%. Ask me questions to work out what might have gone wrong in the lab."

> "Explain the difference between percent yield and atom economy with one example of each."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard general-chemistry definitions (OpenStax Chemistry 2e, chapter 4). The worked example was checked numerically with IUPAC atomic weights.",
  faq: [
    {
      q: "What is the formula for percent yield?",
      a: "Percent yield = (actual yield ÷ theoretical yield) × 100%.",
    },
    {
      q: "How do you find theoretical yield?",
      a: "Convert the limiting reactant to moles, use the mole ratio from the balanced equation to get moles of product, then multiply by the product's molar mass.",
    },
    {
      q: "Can percent yield be over 100%?",
      a: "Not in reality. A result above 100% usually means the product is wet or impure, or there is a calculation error.",
    },
    {
      q: "What is a good percent yield?",
      a: "It depends on the reaction. In teaching labs 70–90% is good; complex multi-step syntheses can be lower and still be considered successful.",
    },
    {
      q: "What is the difference between actual yield and theoretical yield?",
      a: "Actual yield is what you really obtained. Theoretical yield is the maximum possible, calculated from the balanced equation.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "Royal Society of Chemistry", url: "https://www.rsc.org" },
    { label: "Khan Academy: Chemistry", url: "https://www.khanacademy.org/science/chemistry" },
  ],
  related: ["limiting-reactant", "what-is-stoichiometry", "how-to-calculate-molarity"],
};
