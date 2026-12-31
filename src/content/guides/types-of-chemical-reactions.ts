import type { Guide } from "./types";

export const typesOfChemicalReactions: Guide = {
  slug: "types-of-chemical-reactions",
  kind: "explainer",
  title: "Types of Chemical Reactions: The 5 Main Types, With Examples",
  seoTitle: "Types of Chemical Reactions: 5 Main Types + Examples",
  description:
    "The five main types of chemical reactions (synthesis, decomposition, single and double replacement, combustion), how to spot each, and worked examples.",
  keyword: "types of chemical reactions",
  keywords: [
    "types of chemical reactions",
    "5 types of chemical reactions",
    "synthesis reaction",
    "decomposition reaction",
    "single replacement reaction",
    "double replacement reaction",
    "combustion reaction",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Thousands of reactions, a handful of patterns. Learn to read the pattern and you can predict the products before you balance anything.",
  body: String.raw`
## The short answer

**Most reactions in introductory chemistry fit five types: synthesis, decomposition, single replacement, double replacement and combustion.** Each one has a recognisable shape, so you can usually classify a reaction just by looking at what goes in and what comes out.

Chemists also group reactions by *what happens to electrons or ions*: acid–base, redox (oxidation–reduction) and precipitation reactions. Those categories overlap with the five types rather than replacing them. A combustion reaction, for example, is always a redox reaction too.

## An everyday way to picture it

Think of atoms as people at a dance:

- **Synthesis:** two people pair up.
- **Decomposition:** a couple splits.
- **Single replacement:** someone cuts in and takes a partner.
- **Double replacement:** two couples swap partners.
- **Combustion:** someone dances with oxygen and leaves as carbon dioxide and water.

It's a silly picture, but it maps directly onto the general formulas below.

## The five types, with general formulas

| Type | General pattern | Example |
| --- | --- | --- |
| Synthesis (combination) | A + B → AB | 2Na + Cl₂ → 2NaCl |
| Decomposition | AB → A + B | 2H₂O₂ → 2H₂O + O₂ |
| Single replacement | A + BC → AC + B | Zn + 2HCl → ZnCl₂ + H₂ |
| Double replacement | AB + CD → AD + CB | AgNO₃ + NaCl → AgCl + NaNO₃ |
| Combustion | fuel + O₂ → CO₂ + H₂O | CH₄ + 2O₂ → CO₂ + 2H₂O |

**Synthesis** builds one product from two or more reactants. Metals reacting with non-metals to make salts are classic examples.

**Decomposition** is the reverse: one compound breaks into simpler substances, usually because of heat, light or electricity. Heating calcium carbonate gives calcium oxide and carbon dioxide: CaCO₃ → CaO + CO₂.

**Single replacement** happens when a more reactive element pushes a less reactive one out of a compound. Whether it happens at all depends on the **activity series**: zinc replaces hydrogen in acid, but copper does not.

**Double replacement** swaps the partners of two ionic compounds, usually in water. It only "goes" if something drives it: a solid precipitate forms (AgCl above), a gas escapes, or water forms (as in neutralisation: HCl + NaOH → NaCl + H₂O).

**Combustion** is a fast reaction with oxygen that releases heat and light. When a hydrocarbon burns completely, the products are always carbon dioxide and water. With too little oxygen you get *incomplete* combustion, which also makes carbon monoxide and soot.

## Worked example: classify, balance, then calculate

**Problem:** Natural gas is mostly methane, CH₄. Classify its reaction with oxygen, balance it, and find the mass of CO₂ made by burning 16.0 g of methane completely.

**Step 1: classify.** A hydrocarbon plus oxygen giving CO₂ and H₂O is **combustion**.

**Step 2: balance.** Start with carbon (1 each side), then hydrogen (4 H means 2 H₂O), then oxygen last (2 + 2 = 4 O atoms, so 2 O₂):

\[ \text{CH}_4 + 2\text{O}_2 \rightarrow \text{CO}_2 + 2\text{H}_2\text{O} \]

**Step 3: moles of methane.** The molar mass of CH₄ is 12.01 + 4(1.008) = 16.04 g/mol:

\[ n(\text{CH}_4) = \frac{16.0}{16.04} = 0.998 \text{ mol} \]

**Step 4: mole ratio.** One mole of CH₄ gives one mole of CO₂, so you get 0.998 mol of CO₂.

**Step 5: mass of CO₂.** The molar mass of CO₂ is 44.01 g/mol:

\[ m(\text{CO}_2) = 0.998 \times 44.01 = 43.9 \text{ g} \]

So burning 16 g of methane releases almost 44 g of carbon dioxide. The extra mass comes from the oxygen in the air. If balancing is the step that slows you down, see [how to balance chemical equations](/guides/how-to-balance-chemical-equations), and for the mole steps see [what is stoichiometry](/guides/what-is-stoichiometry).

## How to identify a reaction type quickly

Ask these questions in order:

1. **Is O₂ a reactant and are CO₂ and H₂O products?** Combustion.
2. **Is there only one reactant?** Decomposition.
3. **Is there only one product?** Synthesis.
4. **Is a lone element swapping into a compound?** Single replacement.
5. **Are two ionic compounds swapping partners?** Double replacement.

Then ask a second question: **are electrons transferred?** If any element's oxidation state changes, it's also a redox reaction. Synthesis, decomposition, single replacement and combustion involving elements are usually redox. Double replacement normally is not.

## Common mistakes

- **Forcing every reaction into five boxes.** Organic and biochemical reactions often don't fit; the five types are a teaching tool for inorganic reactions.
- **Assuming every single replacement happens.** Check the activity series. Copper metal in zinc sulfate solution does nothing.
- **Assuming every double replacement happens.** If no precipitate, gas or water forms, the ions just stay dissolved and there is no net reaction.
- **Writing products before checking charges.** In double replacement, write correct ionic formulas first (Ca²⁺ and Cl⁻ make CaCl₂, not CaCl), *then* balance.
- **Forgetting water in combustion.** Any fuel containing hydrogen makes water when it burns.

## A little history

Classifying reactions became possible once chemists treated them as rearrangements of conserved matter. **Antoine Lavoisier** showed in the 1770s–80s that combustion is a reaction with oxygen, not the release of a mysterious "phlogiston", and that mass is conserved. **Humphry Davy** used electricity to drive decompositions, isolating sodium and potassium in 1807. You can ask AI portrayals of both about their experiments in Sippa's [Chemistry tutors](/app/explore?tag=Chemistry).

## Practise it with an AI tutor

> "Give me ten reactions, one at a time, and ask me to classify each as synthesis, decomposition, single replacement, double replacement or combustion. Don't tell me the answer until I've tried."

> "Show me a double replacement reaction and ask me to predict whether a precipitate forms using the solubility rules. Explain if I get it wrong."

> "Quiz me on which single replacement reactions actually happen, using the activity series."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard general-chemistry definitions (OpenStax Chemistry 2e, chapter 4). The worked example was balanced by hand and its arithmetic checked numerically using IUPAC standard atomic weights.",
  faq: [
    {
      q: "What are the 5 types of chemical reactions?",
      a: "Synthesis (combination), decomposition, single replacement, double replacement and combustion.",
    },
    {
      q: "What type of reaction is photosynthesis?",
      a: "Overall it builds glucose from carbon dioxide and water, so it is often described as a synthesis reaction. It is also a redox reaction driven by light energy.",
    },
    {
      q: "Is combustion a redox reaction?",
      a: "Yes. The fuel is oxidised and oxygen is reduced, so every combustion reaction is also a redox reaction.",
    },
    {
      q: "How do you tell single and double replacement apart?",
      a: "Single replacement has a lone element reacting with a compound (A + BC). Double replacement has two compounds swapping partners (AB + CD).",
    },
    {
      q: "What is a neutralisation reaction?",
      a: "An acid reacting with a base to make a salt and water, such as HCl + NaOH → NaCl + H₂O. It is a kind of double replacement reaction.",
    },
    {
      q: "Is rusting a chemical reaction?",
      a: "Yes. Iron reacts with oxygen and water to form hydrated iron oxide. It is a slow redox reaction, sometimes classed as synthesis.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "Khan Academy: Chemistry", url: "https://www.khanacademy.org/science/chemistry" },
    { label: "Britannica: Chemical reaction", url: "https://www.britannica.com/science/chemical-reaction" },
  ],
  related: [
    "what-is-a-chemical-reaction",
    "how-to-balance-chemical-equations",
    "what-is-stoichiometry",
    "what-is-a-precipitate",
  ],
};
