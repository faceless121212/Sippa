import type { Guide } from "./types";

export const howToCalculateMolarity: Guide = {
  slug: "how-to-calculate-molarity",
  kind: "explainer",
  title: "How to Calculate Molarity: Formula, Examples and Dilutions",
  seoTitle: "How to Calculate Molarity (Formula + Examples)",
  description:
    "Molarity explained simply: the formula, how to calculate it from grams and millilitres, dilution with M₁V₁ = M₂V₂, and the mistakes to avoid.",
  keyword: "how to calculate molarity",
  keywords: [
    "how to calculate molarity",
    "molarity formula",
    "what is molarity",
    "molarity calculation",
    "molar concentration",
    "dilution formula",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Molarity tells you how concentrated a solution is. One formula and two unit conversions cover almost every question you'll see.",
  body: String.raw`
## What is molarity?

**Molarity (M) is the number of moles of solute dissolved per litre of solution.** A 1 M solution of sodium chloride contains 1 mole of NaCl in every litre of the finished solution.

\[ M = \frac{n}{V} = \frac{\text{moles of solute}}{\text{litres of solution}} \]

Its unit is mol/L, written **M** and read "molar". So 0.5 M is "half molar".

## The intuition: a recipe for concentration

Think of squash or cordial. Two glasses can hold the same amount of syrup but taste completely different if one has much more water. Concentration is about **how much stuff per amount of liquid**.

Chemists count the "stuff" in moles because a mole is a fixed number of particles (6.022 × 10²³). That makes concentrations directly comparable between substances, which grams can't do.

## How to calculate molarity: step by step

1. **Find the moles of solute.** If you're given grams, divide by the molar mass: \( n = \dfrac{m}{M_r} \).
2. **Convert the volume to litres.** Divide millilitres by 1,000.
3. **Divide moles by litres.**

That's it. Almost every mistake happens in step 1 or step 2.

## Worked example 1: from grams

You dissolve **5.85 g of sodium chloride** in water and make the solution up to **250 mL**. What's the molarity?

**Moles of NaCl.** The molar mass is 22.99 + 35.45 = 58.44 g/mol.

\[ n = \frac{5.85}{58.44} = 0.100 \text{ mol} \]

**Volume in litres.**

\[ V = \frac{250}{1000} = 0.250 \text{ L} \]

**Molarity.**

\[ M = \frac{0.100}{0.250} = 0.400 \text{ M} \]

## Worked example 2: rearranging the formula

How many grams of NaCl do you need for **500 mL of 0.200 M** solution?

\[ n = M \times V = 0.200 \times 0.500 = 0.100 \text{ mol} \]
\[ m = n \times M_r = 0.100 \times 58.44 = 5.84 \text{ g} \]

The same formula, rearranged, answers "how much do I weigh out?". That's the question you face in a real lab.

## Dilutions: M₁V₁ = M₂V₂

When you add water to a solution, the moles of solute stay the same and only the volume changes. So moles before equal moles after:

\[ M_1 V_1 = M_2 V_2 \]

**Example:** you have a **2.0 M** stock solution and need **500 mL of 0.50 M**. How much stock do you use?

\[ V_1 = \frac{M_2 V_2}{M_1} = \frac{0.50 \times 500}{2.0} = 125 \text{ mL} \]

Measure 125 mL of stock and add water until the total volume is 500 mL. Here you can keep both volumes in millilitres, because the units cancel on both sides.

## Common mistakes

- **Using millilitres in \( M = n/V \).** That makes your answer 1,000 times too small. Convert to litres first.
- **Using the volume of water instead of the volume of solution.** "Made up to 250 mL" means the final total is 250 mL, not 250 mL of water plus the solid.
- **Mixing up molarity and molality.** Molality (m) is moles per *kilogram of solvent*. It's used where temperature changes the volume.
- **Wrong molar mass.** Count every atom, including water of crystallisation in hydrates such as CuSO₄·5H₂O.
- **Adding stock to water in the wrong order for acids.** In a real lab, add concentrated acid to water, never water to acid.

## Molarity and the mole: where it came from

The mole traces back to **Amedeo Avogadro**, who proposed in 1811 that equal volumes of gases at the same temperature and pressure contain equal numbers of particles. The number named after him is now fixed exactly at 6.02214076 × 10²³ per mole. Concentration in moles per litre became standard as chemistry turned quantitative in the 1800s. You can ask an AI portrayal of Avogadro how he reasoned about invisible particles in Sippa's [Chemistry tutors](/app/explore?tag=Chemistry). For more on the number itself, see [Avogadro's number](/guides/avogadros-number).

## Molarity vs molality

The two names are one letter apart, and students mix them up constantly.

| | Molarity (M) | Molality (m) |
|---|---|---|
| Definition | moles of solute per **litre of solution** | moles of solute per **kilogram of solvent** |
| Units | mol/L | mol/kg |
| Changes with temperature? | Yes, because volume expands | No, because mass doesn't change |
| Common use | Titrations, everyday lab work | Boiling-point and freezing-point calculations |

For dilute solutions in water the two numbers are close, because a litre of dilute solution contains roughly a kilogram of water. For concentrated solutions they can differ a lot.

## Serial dilutions

When you need a very dilute solution, it's more accurate to dilute in stages than in one huge step. In a **tenfold serial dilution**, you take 1 part of solution and add 9 parts of water, then repeat.

Starting from 1.00 M:

- After one tenfold dilution: 0.100 M
- After two: 0.0100 M
- After three: 0.00100 M

Each step multiplies the concentration by 1/10, so after \( n \) steps the concentration is \( 1.00 \times 10^{-n} \) M. Biologists use this all the time to count bacteria, and chemists use it to make calibration standards.

## Practice problems

1. You dissolve 11.7 g of NaCl in enough water to make 250 mL of solution. What is the molarity?
2. How many grams of glucose (C₆H₁₂O₆, 180.16 g/mol) do you need for 2.00 L of a 0.150 M solution?
3. What volume of 2.00 M HCl do you need to make 500 mL of 0.200 M HCl?

**Answers:**

1. \( \frac{11.7}{58.44} = 0.200 \) mol, and \( \frac{0.200}{0.250} = 0.801 \) M (about 0.80 M).
2. \( 0.150 \times 2.00 = 0.300 \) mol, and \( 0.300 \times 180.16 = 54.0 \) g.
3. \( V_1 = \frac{0.200 \times 500}{2.00} = 50.0 \) mL, topped up with water to 500 mL.

## Practise it with an AI tutor

> "Give me five molarity problems: two from grams, two rearranging for mass, one dilution. Let me answer each before you show the method."

> "Explain the difference between molarity and molality with a kitchen example, then test me on which to use."

> "I got 0.0004 M instead of 0.4 M. Ask me questions until I find my mistake."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard general-chemistry definitions (OpenStax Chemistry 2e, chapter 3) and the SI definition of the mole. Worked examples were checked numerically with IUPAC atomic weights.",
  faq: [
    {
      q: "What is the formula for molarity?",
      a: "Molarity equals moles of solute divided by litres of solution: M = n / V.",
    },
    {
      q: "How do you calculate molarity from grams?",
      a: "Divide the mass by the molar mass to get moles, convert the volume to litres, then divide moles by litres.",
    },
    {
      q: "How do you convert mL to L for molarity?",
      a: "Divide by 1,000. For example, 250 mL is 0.250 L.",
    },
    {
      q: "What is the difference between molarity and molality?",
      a: "Molarity is moles per litre of solution; molality is moles per kilogram of solvent. Molality doesn't change with temperature.",
    },
    {
      q: "What does M1V1 = M2V2 mean?",
      a: "It is the dilution equation: the moles of solute before dilution equal the moles after, so concentration times volume stays the same.",
    },
    {
      q: "What is a 1 molar solution?",
      a: "A solution containing exactly one mole of solute in one litre of solution.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "NIST: Avogadro constant (CODATA)", url: "https://physics.nist.gov/cuu/Constants" },
    { label: "IUPAC", url: "https://iupac.org" },
  ],
  related: ["what-is-stoichiometry", "avogadros-number", "limiting-reactant"],
};
