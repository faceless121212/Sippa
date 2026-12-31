import type { Guide } from "./types";

export const subscriptsAndCoefficients: Guide = {
  slug: "subscripts-and-coefficients",
  kind: "explainer",
  title: "Subscripts and Coefficients in Chemistry: What the Numbers Mean",
  seoTitle: "Subscripts and Coefficients in Chemistry, Explained",
  description:
    "What subscripts and coefficients mean, how to count atoms with brackets and hydrates, why you never change a subscript when balancing, plus practice.",
  keyword: "subscripts and coefficients in chemistry",
  keywords: [
    "subscripts and coefficients in chemistry",
    "what is a coefficient in chemistry",
    "what is a subscript in chemistry",
    "difference between subscript and coefficient",
    "what is a superscript in chemistry",
    "how to count atoms in a chemical formula",
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  dek: "In 3H₂O, the little 2 and the big 3 mean completely different things. Mix them up and every balanced equation you write after that will be wrong.",
  body: String.raw`
## The short answer

**A subscript is the small number written after an element's symbol. It tells you how many atoms of that element are in one particle.** In H₂O, the ₂ means each water molecule has two hydrogen atoms.

**A coefficient is the big number written in front of a whole formula. It tells you how many of those particles there are.** In 3H₂O, the 3 means three water molecules.

So:

- The **subscript changes what the substance is.**
- The **coefficient changes how much of it you have.**

That one difference explains every rule in this guide.

## A picture that makes it stick

Think of a formula as a recipe for one sandwich and the coefficient as how many sandwiches you make.

H₂O is "2 slices of hydrogen, 1 slice of oxygen" per sandwich. 3H₂O is three of those sandwiches. You still make the same sandwich; you just make more.

Now change the subscript: H₂O₂ is a different recipe altogether. It's hydrogen peroxide, the stuff that bleaches hair and fizzes on a cut. One extra subscript and you've gone from something you drink to something you definitely shouldn't.

Same with carbon: CO₂ is what you breathe out. CO, carbon monoxide, is a poisonous gas. The only difference is a subscript.

## When there's no number

- **No subscript means 1.** In CO₂ there's no number after C, so one carbon atom per molecule.
- **No coefficient means 1.** In CH₄ + 2O₂ → CO₂ + 2H₂O, there's one CH₄ molecule and one CO₂ molecule.

Nobody writes the 1s. You're expected to see them.

## How to count atoms

The rule: **number of atoms = coefficient × subscript.** Brackets add one extra step.

**Simple formula: 2CO₂**

- Carbon: 2 × 1 = 2
- Oxygen: 2 × 2 = 4

**Brackets: Ca(OH)₂**

A subscript outside a bracket multiplies everything inside it. So (OH)₂ means two OH groups:

- Calcium: 1
- Oxygen: 1 × 2 = 2
- Hydrogen: 1 × 2 = 2

**Coefficient and brackets together: 3Ca(OH)₂**

Multiply by the coefficient last:

- Calcium: 3 × 1 = 3
- Oxygen: 3 × 2 = 6
- Hydrogen: 3 × 2 = 6

**A harder one: Al₂(SO₄)₃** (aluminium sulfate)

- Aluminium: 2
- Sulfur: 1 × 3 = 3
- Oxygen: 4 × 3 = 12

That's 17 atoms in one formula unit.

**Hydrates: CuSO₄·5H₂O** (blue copper sulfate crystals)

The dot joins water molecules trapped in the crystal, and the 5 in front of H₂O is a coefficient that applies to the water only:

- Copper: 1
- Sulfur: 1
- Oxygen: 4 + (5 × 1) = 9
- Hydrogen: 5 × 2 = 10

A good habit: write the element symbols in a column and fill in the counts, rather than doing it in your head.

## Why you never change a subscript when balancing

Balancing an equation means making the number of each kind of atom the same on both sides. You're only allowed to change coefficients.

Take hydrogen burning in oxygen:

\[ \text{H}_2 + \text{O}_2 \rightarrow \text{H}_2\text{O} \]

There are 2 oxygen atoms on the left and only 1 on the right. The tempting fix is to write H₂O₂ on the right. That balances the atoms, but now the equation says hydrogen burns to make hydrogen peroxide, which isn't what happens.

The correct fix is to change coefficients:

\[ 2\,\text{H}_2 + \text{O}_2 \rightarrow 2\,\text{H}_2\text{O} \]

Check: hydrogen 2 × 2 = 4 on the left, 2 × 2 = 4 on the right. Oxygen 2 on the left, 2 × 1 = 2 on the right. Balanced.

You'll sometimes see this written online as 2H₂ + 2O₂ → 2H₂O. Count the oxygens: 4 on the left, 2 on the right. It isn't balanced, which shows how easy it is to slip. Always do the count. There's a full method in [how to balance chemical equations](/guides/how-to-balance-chemical-equations).

## What coefficients mean in moles

Coefficients aren't only counts of molecules. They're also **mole ratios**, which is what makes them useful for calculations.

2H₂ + O₂ → 2H₂O tells you that 2 mol of hydrogen react with 1 mol of oxygen to make 2 mol of water. So if you start with 10 mol of hydrogen, you need 5 mol of oxygen and you'll make 10 mol of water. Turning those mole ratios into grams is the whole of [stoichiometry](/guides/what-is-stoichiometry).

Subscripts never give you a ratio between different substances. They only describe what's inside one particle.

## Where subscripts come from in ionic compounds

For an ionic compound, subscripts are whatever makes the charges cancel. Aluminium forms Al³⁺ and oxygen forms O²⁻. You need the total positive charge to equal the total negative charge:

- 2 aluminium ions: 2 × (+3) = +6
- 3 oxide ions: 3 × (−2) = −6

So aluminium oxide is **Al₂O₃**. A quick shortcut is the "criss-cross": the 3 from Al³⁺ becomes oxygen's subscript and the 2 from O²⁻ becomes aluminium's. Just remember to simplify when you can: Mg²⁺ and O²⁻ criss-cross to Mg₂O₂, which simplifies to MgO.

## Superscripts are something else again

A **superscript** is a small raised number or sign. In chemistry it usually shows **charge**: Na⁺, Cl⁻, Ca²⁺, SO₄²⁻. In SO₄²⁻ the ₄ is a subscript (four oxygen atoms) and the ²⁻ is a superscript (the whole group carries a 2− charge).

Superscripts are also used for mass numbers in isotope symbols, like ¹⁴C for carbon-14. See [what an isotope is](/guides/what-is-an-isotope).

## Bonus: -ide, -ate and -ite

The names tell you about oxygen and subscripts too, which is why this question comes up alongside subscripts:

- **-ide** usually means a single element as a negative ion: chloride Cl⁻, oxide O²⁻, sulfide S²⁻.
- **-ate** is a group containing oxygen: sulfate SO₄²⁻, nitrate NO₃⁻, carbonate CO₃²⁻.
- **-ite** has one fewer oxygen than the -ate, with the same charge: sulfite SO₃²⁻, nitrite NO₂⁻.

So the oxygen subscript drops by one when you go from -ate to -ite.

## How to type subscripts

- **Microsoft Word:** select the number and press Ctrl and = together (Cmd and = on a Mac).
- **Google Docs:** select it and press Ctrl and comma (Cmd and comma on a Mac).
- **Anywhere else:** copy the characters ₂ ₃ ₄ from this page, or write H2O. In plain text, "H2O" is understood everywhere.

## Practice

Count the atoms, then check below.

1. How many oxygen atoms in 4H₂O?
2. How many hydrogen atoms in 2NH₃?
3. How many oxygen atoms in Mg(NO₃)₂?
4. How many atoms of each element in 3Fe₂(SO₄)₃?
5. Balance: N₂ + H₂ → NH₃

**Answers.**
1. 4 × 1 = 4.
2. 2 × 3 = 6.
3. 3 × 2 = 6.
4. Iron 3 × 2 = 6; sulfur 3 × 3 = 9; oxygen 3 × 4 × 3 = 36.
5. N₂ + 3H₂ → 2NH₃ (nitrogen 2 = 2; hydrogen 6 = 6).

## Common mistakes

- **Changing a subscript to balance an equation.** It changes the substance. Only change coefficients.
- **Applying a coefficient to only the first element.** 2H₂O means two whole water molecules: 4 H and 2 O, not 4 H and 1 O.
- **Forgetting the bracket multiplier.** In Ca(OH)₂ there are 2 hydrogens, not 1.
- **Putting a coefficient in the middle of a formula.** Coefficients only ever go at the front.
- **Leaving coefficients unsimplified.** 4H₂ + 2O₂ → 4H₂O balances, but the convention is the smallest whole numbers: 2H₂ + O₂ → 2H₂O.

## A little history

Writing elements as letters came from the Swedish chemist **Jöns Jacob Berzelius** in the 1810s. He wrote the numbers as small raised figures; the subscript habit came later. The idea behind those numbers, that compounds contain elements in fixed whole-number ratios, goes back to **John Dalton**'s atomic theory in the early 1800s. You can ask an [AI tutor in Dalton's style](/app/c/john-dalton) to give you formulas to count.

## Practise it with an AI tutor

> "Give me ten formulas with brackets and hydrates, one at a time. I'll count every atom. Don't tell me if I'm right until I've done all of them."

> "Give me five unbalanced equations, and if I ever change a subscript, stop me and explain what substance I've accidentally made."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written after reviewing the top-ranking explanations (a GYSTC worksheet, Chemistry LibreTexts on writing balanced equations, Sciencing) and checked against OpenStax Chemistry 2e (chapters 2 and 4). All atom counts and balanced equations were checked by hand.",
  faq: [
    {
      q: "What's the difference between a subscript and a coefficient?",
      a: "A subscript (small, after a symbol) tells you how many atoms of that element are in one particle. A coefficient (big, in front of a formula) tells you how many particles there are. 3H₂O is three molecules, each with two hydrogen atoms.",
    },
    {
      q: "What is a coefficient in chemistry?",
      a: "The number in front of a formula in a chemical equation. It counts molecules or formula units, and in calculations it gives the mole ratio between substances.",
    },
    {
      q: "Why can't you change subscripts when balancing equations?",
      a: "Because changing a subscript changes the substance. H₂O is water but H₂O₂ is hydrogen peroxide. You balance by changing coefficients only.",
    },
    {
      q: "How do you know if it's -ate, -ite or -ide?",
      a: "-ide is usually a single element ion (chloride, oxide). -ate is an oxygen-containing group (sulfate SO₄²⁻). -ite has one fewer oxygen with the same charge (sulfite SO₃²⁻).",
    },
    {
      q: "How do you write a subscript in chemistry?",
      a: "Write it smaller and slightly below the line, right after the element symbol: H₂O. In Word use Ctrl and =, in Google Docs Ctrl and comma, or just type H2O in plain text.",
    },
    {
      q: "What is a superscript in chemistry?",
      a: "A small raised number or sign, usually showing an ion's charge (Ca²⁺, SO₄²⁻) or an isotope's mass number (¹⁴C).",
    },
  ],
  sources: [
    {
      label: "GYSTC: Subscripts and Coefficients (worksheet)",
      url: "https://gystc.org/wp-content/uploads/2020/04/subscripts_and_coefficients.pdf",
    },
    {
      label: "Sciencing: Difference Between a Coefficient and a Subscript",
      url: "https://www.sciencing.com/difference-between-coefficient-subscript-8456001/",
    },
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
  ],
  related: [
    "how-to-balance-chemical-equations",
    "what-is-stoichiometry",
    "what-is-an-isotope",
    "ionic-vs-covalent-bonds",
  ],
};
