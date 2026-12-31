import type { Guide } from "./types";

export const howToBalanceChemicalEquations: Guide = {
  slug: "how-to-balance-chemical-equations",
  kind: "explainer",
  title: "How to Balance Chemical Equations: A Step-by-Step Method",
  seoTitle: "How to Balance Chemical Equations Step by Step",
  description:
    "Learn how to balance chemical equations with a simple step-by-step method, three worked examples (from easy to tricky) and the mistakes that cost marks.",
  keyword: "how to balance chemical equations",
  keywords: [
    "how to balance chemical equations",
    "balancing chemical equations",
    "balancing equations",
    "balancing chemical equations examples",
    "balancing combustion equations",
    "law of conservation of mass",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "A balanced equation is just bookkeeping: every atom you start with must still be there at the end. Here's a method that works every time, with worked examples.",
  body: String.raw`
## Why equations need balancing

**Balancing a chemical equation means choosing whole-number coefficients so the number of atoms of each element is the same on both sides.** This follows from the **law of conservation of mass**: atoms are rearranged in a reaction, never created or destroyed.

An unbalanced equation like

\[ \mathrm{H_2 + O_2 \rightarrow H_2O} \]

has 2 oxygen atoms on the left and only 1 on the right. Oxygen can't vanish, so something is wrong. The balanced version is

\[ \mathrm{2H_2 + O_2 \rightarrow 2H_2O} \]

Now there are 4 hydrogens and 2 oxygens on each side.

## An everyday way to picture it

Think of building sandwiches. A sandwich takes 2 slices of bread and 1 slice of cheese. If you have 6 slices of bread, you need 3 slices of cheese and you'll make 3 sandwiches:

6 bread + 3 cheese → 3 sandwiches

The recipe (the formula of each substance) is fixed. You only change **how many** of each you use. Balancing equations works the same way: you change coefficients in front of formulas, never the subscripts inside them.

## The step-by-step method

1. **Write the correct formulas** for every reactant and product. Get these right first; balancing can't fix a wrong formula.
2. **Count atoms of each element** on both sides. A small table helps.
3. **Balance one element at a time** by adding coefficients. Start with elements that appear in only one compound on each side. Leave hydrogen and oxygen until later, and leave any element that appears on its own (like O₂ or Fe) until last.
4. **Treat polyatomic ions as a unit** if they appear unchanged on both sides (for example SO₄²⁻ or NO₃⁻).
5. **Recount everything.** Adjusting one coefficient often unbalances another element.
6. **Reduce to the smallest whole numbers.** If every coefficient is even, divide them all by 2.

## Worked example 1: methane burning

Methane burns in oxygen to make carbon dioxide and water:

\[ \mathrm{CH_4 + O_2 \rightarrow CO_2 + H_2O} \]

- **Carbon:** 1 on each side. Balanced.
- **Hydrogen:** 4 on the left, 2 on the right. Put a 2 in front of H₂O: \( \mathrm{CH_4 + O_2 \rightarrow CO_2 + 2H_2O} \)
- **Oxygen:** right side now has \( 2 + 2 = 4 \). Left has 2. Put a 2 in front of O₂.

\[ \mathrm{CH_4 + 2O_2 \rightarrow CO_2 + 2H_2O} \]

Check: C 1 = 1, H 4 = 4, O 4 = 4. Done.

## Worked example 2: propane

\[ \mathrm{C_3H_8 + O_2 \rightarrow CO_2 + H_2O} \]

1. **Carbon:** 3 on the left, so put 3 in front of CO₂.
2. **Hydrogen:** 8 on the left, so put 4 in front of H₂O (4 × 2 = 8).
3. **Oxygen:** right side is \( 3 \times 2 + 4 \times 1 = 10 \). Left needs 10, so put 5 in front of O₂.

\[ \mathrm{C_3H_8 + 5O_2 \rightarrow 3CO_2 + 4H_2O} \]

Check: C 3 = 3, H 8 = 8, O 10 = 10.

## Worked example 3: rusting iron (the tricky one)

\[ \mathrm{Fe + O_2 \rightarrow Fe_2O_3} \]

Oxygen is the problem: 2 on the left, 3 on the right. The lowest common multiple of 2 and 3 is 6.

1. Put 3 in front of O₂ and 2 in front of Fe₂O₃: \( \mathrm{Fe + 3O_2 \rightarrow 2Fe_2O_3} \). Now O is 6 = 6.
2. Iron: right side has \( 2 \times 2 = 4 \). Put 4 in front of Fe.

\[ \mathrm{4Fe + 3O_2 \rightarrow 2Fe_2O_3} \]

Check: Fe 4 = 4, O 6 = 6.

**Tip for odd oxygen counts:** if you end up needing an odd number of O atoms from O₂, temporarily use a fraction (like \( \tfrac{7}{2}\mathrm{O_2} \)), then multiply every coefficient by 2 to clear it.

## Common mistakes

- **Changing subscripts.** Turning H₂O into H₂O₂ "balances" oxygen but makes hydrogen peroxide, a different substance. Only change coefficients.
- **Forgetting to recount.** Fixing hydrogen often breaks oxygen.
- **Leaving fractions or non-simplest ratios.** Final coefficients should be the smallest whole numbers.
- **Miscounting with brackets.** In Ca(OH)₂ there are 2 oxygens and 2 hydrogens. A coefficient multiplies everything: 3Ca(OH)₂ has 6 O and 6 H.
- **Ignoring diatomic elements.** Hydrogen, nitrogen, oxygen, fluorine, chlorine, bromine and iodine exist as H₂, N₂, O₂ and so on.

## A short history

The rule behind balancing comes from Antoine Lavoisier, who in the 1770s and 1780s weighed reactants and products in sealed vessels and showed that total mass stays the same. That turned chemistry into a quantitative science. Shortly after, John Dalton explained why: matter is made of atoms that combine in fixed whole-number ratios, which is exactly what coefficients describe.

Both Lavoisier and Dalton are among Sippa's [Chemistry tutors](/app/explore?tag=Chemistry). Once you can balance equations, the next step is using them for amounts: see [stoichiometry](/guides/what-is-stoichiometry) and the [limiting reactant](/guides/limiting-reactant).

## Practise it with an AI tutor

Balancing is a skill, so practise it in volume:

> Give me 10 unbalanced equations, from easy to hard, one at a time. Let me balance each before you check it, and if I'm wrong, give a hint rather than the answer.

> Show me how to balance the combustion of ethanol, C₂H₅OH, but stop after each step and ask me what to do next.

> I keep getting oxygen wrong in combustion equations. Give me five more until I can do them without help.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard introductory chemistry methods (OpenStax Chemistry 2e). Every worked example was checked atom by atom before publishing.",
  faq: [
    {
      q: "What is the easiest way to balance chemical equations?",
      a: "Count atoms of each element on both sides, then add coefficients one element at a time, starting with elements that appear in only one compound per side and leaving hydrogen, oxygen and lone elements until last. Recount after every change.",
    },
    {
      q: "Why do we balance chemical equations?",
      a: "Because of the law of conservation of mass: atoms are not created or destroyed in a reaction, so each element must have the same number of atoms on both sides.",
    },
    {
      q: "Can you change subscripts when balancing equations?",
      a: "No. Subscripts define the substance. Changing H₂O to H₂O₂ makes a different chemical. Only change the coefficients in front of formulas.",
    },
    {
      q: "How do you balance CH4 + O2?",
      a: "CH₄ + 2O₂ → CO₂ + 2H₂O. Carbon balances at 1, put 2 in front of water to balance hydrogen, then 2 in front of O₂ to balance the 4 oxygens.",
    },
    {
      q: "What do you do if you get a fraction when balancing?",
      a: "Multiply every coefficient in the equation by the denominator so they are all whole numbers, then check the ratio is in its simplest form.",
    },
    {
      q: "What are the 7 diatomic elements?",
      a: "Hydrogen, nitrogen, oxygen, fluorine, chlorine, bromine and iodine. On their own they exist as two-atom molecules such as H₂ and O₂.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e: Writing and balancing chemical equations",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "Britannica: Antoine Lavoisier", url: "https://www.britannica.com/biography/Antoine-Lavoisier" },
    { label: "Khan Academy: Chemistry", url: "https://www.khanacademy.org/science/chemistry" },
  ],
  related: [
    "what-is-stoichiometry",
    "limiting-reactant",
    "dalton-atomic-theory",
    "subscripts-and-coefficients",
  ],
};
