import type { Guide } from "./types";

export const whatIsAChemicalReaction: Guide = {
  slug: "what-is-a-chemical-reaction",
  kind: "explainer",
  title: "What Is a Chemical Reaction? Definition, Signs and Examples",
  seoTitle: "What Is a Chemical Reaction? Definition, Signs, Examples",
  description:
    "What a chemical reaction is, the signs that one has happened, how it differs from a physical change, and a worked example showing conservation of mass.",
  keyword: "what is a chemical reaction",
  keywords: [
    "what is a chemical reaction",
    "chemical reaction definition",
    "signs of a chemical reaction",
    "chemical vs physical change",
    "examples of chemical reactions",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Bread browning, iron rusting, your cells burning sugar: all chemical reactions. Here's what they have in common and how to tell one apart from a physical change.",
  body: String.raw`
## The short answer

**A chemical reaction is a process in which substances (the reactants) turn into different substances (the products) by breaking chemical bonds and forming new ones.** The atoms themselves aren't created or destroyed; they're rearranged into new combinations with new properties.

That last part is the key test. After a chemical reaction you have something *new*: a gas that wasn't there, a solid with a different colour, a liquid that smells different.

## An everyday example

Toast a slice of bread. The surface turns brown, smells different and tastes different. You can't untoast it. Sugars and proteins on the surface have reacted (the browning is called the Maillard reaction) to form new compounds.

Compare that with melting butter. It changes from solid to liquid, but it's still butter, and it sets again in the fridge. That's a **physical change**: the substance stays the same, only its state or shape changes.

## Signs that a chemical reaction has happened

No single sign proves a reaction, but these are strong clues:

- **A colour change** that isn't just mixing dyes (a copper roof turning green).
- **A gas forming** when no boiling is involved (bubbles when baking soda meets vinegar).
- **A precipitate**: a solid appearing when two clear solutions mix.
- **Energy given out or taken in**: heat, light or a sudden temperature drop.
- **A new smell**, such as rotting food.
- **It is hard to reverse** by simple physical means.

Be careful with the last two "signs" alone: boiling water bubbles and dissolving some salts gets cold, but both are physical changes.

## What's happening at the atomic level

A reaction is written as a **chemical equation**:

\[ \text{reactants} \rightarrow \text{products} \]

For example, magnesium burning in air:

\[ 2\text{Mg} + \text{O}_2 \rightarrow 2\text{MgO} \]

Three things are always true:

1. **Bonds break and form.** Here the O=O bond in oxygen breaks, and new ionic bonds hold Mg²⁺ and O²⁻ together.
2. **Atoms are conserved.** Two Mg and two O atoms on each side. That's why equations must be balanced.
3. **Energy changes.** Breaking bonds takes energy, forming bonds releases it. If more is released than absorbed, the reaction is **exothermic** (magnesium burns with a brilliant white flame). If more is absorbed, it's **endothermic** (like the instant cold packs used for sports injuries).

Reactions also need the particles to collide with enough energy, the **activation energy**. That's why a match needs striking, and why heating, stirring, smaller pieces or a catalyst speed reactions up.

## Worked example: conservation of mass

**Problem:** You burn 2.43 g of magnesium ribbon completely. What mass of magnesium oxide forms, and how much oxygen did it take from the air?

**Step 1: moles of magnesium.** Magnesium's molar mass is 24.31 g/mol:

\[ n(\text{Mg}) = \frac{2.43}{24.31} = 0.100 \text{ mol} \]

**Step 2: mole ratio.** The equation shows 2 Mg → 2 MgO, a 1:1 ratio, so 0.100 mol of MgO forms.

**Step 3: mass of product.** MgO has a molar mass of 24.31 + 16.00 = 40.31 g/mol:

\[ m(\text{MgO}) = 0.100 \times 40.31 = 4.03 \text{ g} \]

**Step 4: oxygen used.** Mass is conserved, so the extra mass came from oxygen:

\[ 4.03 - 2.43 = 1.60 \text{ g of O}_2 \]

The white powder weighs *more* than the ribbon you started with. In the 1700s, results like this helped overturn the idea that burning releases a substance. For more problems in this style, see [what is stoichiometry](/guides/what-is-stoichiometry).

## How fast do reactions go?

Some reactions are over in a fraction of a second (an explosion), others take years (iron rusting on a bridge). Four things change the rate:

- **Temperature:** hotter particles collide more often and with more energy.
- **Concentration or pressure:** more particles in the same space means more collisions.
- **Surface area:** powders react faster than lumps because more particles are exposed.
- **Catalysts:** they provide an easier pathway with lower activation energy and are not used up. Enzymes are the catalysts in living things.

## Main types of reactions

Chemists sort reactions into families: synthesis, decomposition, single replacement, double replacement and combustion, plus broader groups such as acid–base and redox reactions. Each has a recognisable pattern. See [types of chemical reactions](/guides/types-of-chemical-reactions) for examples of each and a quick way to classify them.

## Common mistakes

- **Calling dissolving a reaction.** Sugar dissolving in tea is usually a physical change; you can get the sugar back by evaporating the water.
- **Thinking mass is lost when something burns.** Wood ash is lighter than wood because gases (CO₂ and water vapour) escape, not because matter disappears.
- **Changing subscripts to balance an equation.** That changes the substance. Only change the coefficients in front.
- **Confusing state changes with reactions.** Ice melting, water boiling and iodine subliming are physical changes.
- **Treating every bubble as a gas product.** Boiling makes bubbles too.

## A little history

**Antoine Lavoisier** is often called the father of modern chemistry because he weighed reactants and products carefully and stated the law of conservation of mass in the late 1700s. **John Dalton** then explained it in the early 1800s: atoms are rearranged, never created or destroyed. You can ask AI portrayals of both in Sippa's [Chemistry tutors](/app/explore?tag=Chemistry).

## Practise it with an AI tutor

> "List ten everyday changes one at a time and ask me whether each is a chemical or physical change. Make me justify my answer before you tell me."

> "Explain exothermic and endothermic reactions using bond energies, then give me a simple calculation to try."

> "Give me a conservation-of-mass problem like burning magnesium and check my steps."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard general-chemistry definitions (OpenStax Chemistry 2e, chapters 1 and 4). The worked example's arithmetic was checked numerically using IUPAC standard atomic weights.",
  faq: [
    {
      q: "What is a chemical reaction in simple terms?",
      a: "It is when substances change into new substances because the bonds between their atoms break and re-form in new arrangements.",
    },
    {
      q: "What are 5 signs of a chemical reaction?",
      a: "A colour change, gas production, a precipitate forming, a change in temperature or light given off, and a new smell.",
    },
    {
      q: "Is boiling water a chemical reaction?",
      a: "No. Boiling is a physical change: the water molecules stay H₂O and only move from liquid to gas.",
    },
    {
      q: "Is mass lost in a chemical reaction?",
      a: "No. Mass is conserved. If something seems lighter after burning, a gas has escaped; if heavier, it has gained atoms from the air.",
    },
    {
      q: "What is the difference between a chemical and physical change?",
      a: "A chemical change makes a new substance with new properties. A physical change alters only the form or state of the same substance.",
    },
    {
      q: "What are examples of chemical reactions in everyday life?",
      a: "Cooking food, rusting iron, burning fuel, digestion, photosynthesis, and baking soda fizzing with vinegar.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "Britannica: Chemical reaction", url: "https://www.britannica.com/science/chemical-reaction" },
    { label: "Khan Academy: Chemistry", url: "https://www.khanacademy.org/science/chemistry" },
  ],
  related: [
    "types-of-chemical-reactions",
    "how-to-balance-chemical-equations",
    "what-is-an-atom",
    "chemical-vs-physical-change",
  ],
};
