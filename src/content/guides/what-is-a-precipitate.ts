import type { Guide } from "./types";

export const whatIsAPrecipitate: Guide = {
  slug: "what-is-a-precipitate",
  kind: "explainer",
  title: "What Is a Precipitate in Chemistry? Precipitation Reactions Explained",
  seoTitle: "What Is a Precipitate in Chemistry? Definition + Examples",
  description:
    "What a precipitate is, why a solid appears when two clear solutions mix, how to predict it with solubility rules, and how to write the net ionic equation.",
  keyword: "what is a precipitate in chemistry",
  keywords: [
    "what is a precipitate in chemistry",
    "precipitate definition",
    "what is a precipitation reaction in chemistry",
    "solubility rules",
    "net ionic equation",
    "how do you know if a precipitate forms",
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  dek: "Pour clear silver nitrate into clear salt water and a white cloud appears in under a second. That cloud is a precipitate, and once you know the rules you can predict it before you pour.",
  body: String.raw`
## The short answer

**A precipitate is an insoluble solid that forms when two solutions are mixed.** The reaction that makes it is a **precipitation reaction**.

Here's the one everyone sees first. Silver nitrate solution and sodium chloride solution are both clear and colourless. Mix them and you instantly get a milky white solid, silver chloride:

\[ \text{AgNO}_3(aq) + \text{NaCl}(aq) \rightarrow \text{AgCl}(s) + \text{NaNO}_3(aq) \]

The **(s)** after AgCl is the precipitate. The **(aq)** labels mean "dissolved in water". Two clear liquids in, a solid out: that's the pattern.

A bit of vocabulary you'll meet: the chemical you add to cause the solid is the **precipitant**, and the clear liquid left above the solid once it settles is the **supernatant**.

## Why a solid suddenly appears

Before mixing, each solution is full of separate ions surrounded by water molecules. Silver nitrate solution contains Ag⁺ and NO₃⁻ ions. Salt water contains Na⁺ and Cl⁻ ions.

When you pour them together, all four kinds of ion are briefly floating around in the same beaker. Most pairings are happy to stay dissolved. But Ag⁺ and Cl⁻ attract each other so strongly that water can't keep them apart. They lock into a solid lattice, the lattice grows into particles big enough to see, and the liquid goes cloudy.

Na⁺ and NO₃⁻ never do anything. They started dissolved and they finish dissolved. They're called **spectator ions**, and they're about to disappear from our equation.

In more formal terms, a compound precipitates when its concentration in solution goes above its **solubility**. Silver chloride's solubility in water is tiny (well under a milligram per 100 mL at room temperature), so even small amounts of Ag⁺ and Cl⁻ meeting will exceed it.

## How to predict a precipitate: the solubility rules

You don't have to guess. The **solubility rules** tell you which ionic compounds dissolve in water and which don't. Here's the short version that covers almost every exam question:

| Usually **soluble** | Exceptions (these are **insoluble**) |
|---|---|
| Group 1 compounds (Li⁺, Na⁺, K⁺…) and ammonium NH₄⁺ | None worth knowing at this level |
| Nitrates NO₃⁻ and acetates CH₃COO⁻ | None |
| Chlorides, bromides, iodides | With Ag⁺, Pb²⁺, Hg₂²⁺ |
| Sulfates SO₄²⁻ | With Ba²⁺, Pb²⁺, Ca²⁺, Sr²⁺ |

| Usually **insoluble** | Exceptions (these are **soluble**) |
|---|---|
| Carbonates CO₃²⁻, phosphates PO₄³⁻ | With group 1 or NH₄⁺ |
| Hydroxides OH⁻ | With group 1 or NH₄⁺; Ca²⁺, Sr²⁺ and Ba²⁺ hydroxides dissolve slightly |
| Sulfides S²⁻ | With group 1 or NH₄⁺ |

Two rules do most of the work: **anything with sodium, potassium, ammonium or nitrate dissolves**, and **silver and lead are the usual troublemakers**. If you only remember those, you'll get most questions right.

## The four-step method

1. **Split both reactants into their ions.**
2. **Swap partners.** The cation from one pairs with the anion from the other. Write correct formulas using the charges.
3. **Check each new pairing against the solubility rules.** An insoluble one is your precipitate. If both are soluble, there's no reaction.
4. **Write the net ionic equation**: just the ions that form the solid.

## Worked example 1: lead nitrate and potassium iodide

This is the "golden rain" demonstration: two colourless solutions make a bright yellow solid.

**Step 1.** Pb(NO₃)₂ gives Pb²⁺ and NO₃⁻. KI gives K⁺ and I⁻.

**Step 2.** Swapping gives PbI₂ and KNO₃. (Lead is 2+ and iodide is 1−, so you need two iodides per lead.)

**Step 3.** KNO₃ contains potassium and nitrate, so it's soluble. PbI₂ is an iodide with lead, which is on the exceptions list: insoluble. PbI₂ is the precipitate.

Balanced molecular equation:

\[ \text{Pb(NO}_3\text{)}_2(aq) + 2\,\text{KI}(aq) \rightarrow \text{PbI}_2(s) + 2\,\text{KNO}_3(aq) \]

Full ionic equation (every dissolved compound split into ions, the solid left whole):

\[ \text{Pb}^{2+} + 2\,\text{NO}_3^- + 2\,\text{K}^+ + 2\,\text{I}^- \rightarrow \text{PbI}_2(s) + 2\,\text{K}^+ + 2\,\text{NO}_3^- \]

**Step 4.** Cross out what appears unchanged on both sides (2 K⁺ and 2 NO₃⁻). What's left is the net ionic equation:

\[ \text{Pb}^{2+}(aq) + 2\,\text{I}^-(aq) \rightarrow \text{PbI}_2(s) \]

Check it: atoms balance (1 Pb, 2 I each side) and charge balances (+2 − 2 = 0 on the left, 0 on the right).

## Worked example 2: copper sulfate and sodium hydroxide

Blue copper sulfate solution plus colourless sodium hydroxide gives a pale blue, jelly-like solid.

- Ions: Cu²⁺, SO₄²⁻, Na⁺, OH⁻.
- New pairings: Cu(OH)₂ and Na₂SO₄.
- Rules: sodium compounds dissolve, so Na₂SO₄ stays in solution. Hydroxides are insoluble unless group 1, so Cu(OH)₂ precipitates.

\[ \text{CuSO}_4(aq) + 2\,\text{NaOH}(aq) \rightarrow \text{Cu(OH)}_2(s) + \text{Na}_2\text{SO}_4(aq) \]

Net ionic equation:

\[ \text{Cu}^{2+}(aq) + 2\,\text{OH}^-(aq) \rightarrow \text{Cu(OH)}_2(s) \]

## Worked example 3: when nothing happens

Mix sodium chloride and potassium nitrate solutions. Swapping partners gives KCl and NaNO₃. Both contain group 1 metals, so both dissolve. Every ion is a spectator, nothing precipitates, and you write **"no reaction"**. The beaker just contains four kinds of dissolved ion.

That's the most common trap: assuming every double replacement produces something. It only "goes" if a solid, a gas or water forms. (For the bigger picture, see the [five types of chemical reactions](/guides/types-of-chemical-reactions).)

## Precipitate colours worth knowing

Colours are how chemists use precipitates to identify ions. These come up a lot in GCSE, A-level and AP lab questions:

| Precipitate | Colour | What it tells you |
|---|---|---|
| AgCl | White | Chloride ions present |
| AgBr | Cream | Bromide ions present |
| AgI | Yellow | Iodide ions present |
| BaSO₄ | White | Sulfate ions present |
| PbI₂ | Bright yellow | Lead or iodide present |
| Cu(OH)₂ | Pale blue | Copper(II) ions present |
| Fe(OH)₂ | Green | Iron(II) ions present |
| Fe(OH)₃ | Orange-brown | Iron(III) ions present |

The **halide test** works like this: add a little dilute nitric acid to your sample (to remove carbonate ions that would also give a precipitate), then add silver nitrate, and read the colour. The **sulfate test** uses dilute hydrochloric acid followed by barium chloride: a white precipitate means sulfate.

## Where you meet precipitates outside the lab

- **Soap scum and kettle scale.** Hard water contains calcium and magnesium ions. With soap they form an insoluble grey scum, which is why soap lathers badly in hard-water areas.
- **Kidney stones.** Many are calcium oxalate, a salt that precipitates when its ions get too concentrated in urine.
- **Water treatment.** Plants add chemicals that precipitate phosphates and heavy metals so they can be filtered out.
- **Barium meals for X-rays.** Barium ions are toxic, but barium sulfate is so insoluble that patients can swallow it safely to make their gut show up on an X-ray.

## Common mistakes

- **Splitting the precipitate into ions** in the ionic equation. Solids stay written as one formula.
- **Wrong formulas after swapping.** Use the charges: Ca²⁺ with Cl⁻ is CaCl₂, not CaCl. Balance only after the formulas are right; see [how to balance chemical equations](/guides/how-to-balance-chemical-equations).
- **Forgetting state symbols.** Without (s) and (aq), an examiner can't see which product is the precipitate.
- **A net ionic equation that doesn't balance for charge.** Total charge must be the same on both sides.
- **Confusing it with weather.** In chemistry, "precipitation" means a solid forming from a solution, not rain.

## Practise it with an AI tutor

> "Give me five pairs of solutions. For each one I'll predict the precipitate using the solubility rules and write the net ionic equation. Mark me step by step."

> "Describe a mystery solution's results in the halide and sulfate tests and let me identify the ions."

Find a chemistry tutor in Sippa's [Chemistry tutors](/app/explore?tag=Chemistry).

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written after reviewing the top-ranking explanations (Wikipedia, Chemistry LibreTexts on precipitation reactions, Chemicool) and checked against OpenStax Chemistry 2e (chapter 4, precipitation reactions and solubility guidelines). The solubility table is the simplified set used in introductory courses; full tables have more exceptions.",
  faq: [
    {
      q: "What is a precipitate in simple terms?",
      a: "A solid that forms and separates out when two solutions are mixed, because two of the ions combine into a compound that doesn't dissolve in water.",
    },
    {
      q: "How do you determine if a precipitate forms?",
      a: "Swap the partners of the two ionic compounds, then check each new compound against the solubility rules. If one is insoluble, it precipitates. If both are soluble, there's no reaction.",
    },
    {
      q: "What is a precipitation reaction?",
      a: "A reaction in solution in which two dissolved ionic compounds exchange ions and one of the products is an insoluble solid, the precipitate. Silver nitrate plus sodium chloride giving silver chloride is the classic example.",
    },
    {
      q: "What does the word precipitate mean?",
      a: "As a noun in chemistry it's the solid that forms. As a verb it means to come out of solution as a solid: 'silver chloride precipitates'.",
    },
    {
      q: "What are spectator ions?",
      a: "Ions that are dissolved before and after the reaction and take no part in it. They're left out of the net ionic equation.",
    },
    {
      q: "Is forming a precipitate a chemical change?",
      a: "Yes. A new substance with different properties forms from the dissolved ions, which is one of the standard signs of a chemical change.",
    },
  ],
  sources: [
    {
      label: "Wikipedia: Precipitation (chemistry)",
      url: "https://en.wikipedia.org/wiki/Precipitation_(chemistry)",
    },
    {
      label: "Chemistry LibreTexts: Precipitation Reactions",
      url: "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Main_Group_Reactions/Reactions_in_Aqueous_Solutions/Precipitation_Reactions",
    },
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
  ],
  related: [
    "types-of-chemical-reactions",
    "chemical-vs-physical-change",
    "how-to-balance-chemical-equations",
    "ionic-vs-covalent-bonds",
  ],
};
