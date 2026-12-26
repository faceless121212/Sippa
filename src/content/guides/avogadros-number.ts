import type { Guide } from "./types";

export const avogadrosNumber: Guide = {
  slug: "avogadros-number",
  kind: "explainer",
  title: "Avogadro's Number Explained: What It Is and How to Use It",
  seoTitle: "Avogadro's Number Explained (6.022 × 10²³)",
  description:
    "Avogadro's number is 6.02214076 × 10²³ per mole. Learn what it means, why chemists need it, and how to convert between grams, moles and particles.",
  keyword: "avogadro's number",
  keywords: [
    "avogadro's number",
    "avogadro constant",
    "what is avogadro's number",
    "the mole in chemistry",
    "what is a mole in chemistry",
    "moles to molecules",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Atoms are absurdly small, so chemists count them by the mole. Avogadro's number is the bridge between grams you can weigh and particles you can't see.",
  body: String.raw`
## What is Avogadro's number?

**Avogadro's number is the number of particles in one mole of a substance: exactly \( 6.02214076 \times 10^{23} \).** Since 2019 this value has been fixed by definition in the International System of Units (SI). When it carries units, it's called the **Avogadro constant**:

\[ N_A = 6.02214076 \times 10^{23}\ \mathrm{mol^{-1}} \]

For most calculations, \( 6.022 \times 10^{23} \) is precise enough.

A **mole** is simply that many things, the way a dozen is 12 things. One mole of carbon atoms, one mole of water molecules and one mole of electrons each contain \( 6.022 \times 10^{23} \) particles.

## Why chemists need such a huge number

Atoms are tiny. A single water molecule has a mass of about \( 3 \times 10^{-23} \) grams. You can't count molecules one by one, but you can weigh a sample. Avogadro's number is chosen so that **one mole of a substance has a mass in grams equal to its relative molecular (or atomic) mass**. That makes the periodic table directly useful:

- One mole of carbon-12 atoms has a mass of about 12 g.
- One mole of water (H₂O) has a mass of about \( 2(1.008) + 15.999 = 18.015 \) g.

## An everyday way to picture how big it is

\( 6.022 \times 10^{23} \) is hard to imagine. A few comparisons:

- A mole of grains of sand would cover a large country many metres deep.
- If you counted one particle per second, a mole would take you millions of times longer than the age of the universe.
- Yet a mole of water is just 18 mL, about a large spoonful.

That contrast is the point: ordinary amounts of matter contain staggering numbers of particles.

## The three conversions you need

Most mole problems use two simple relationships:

\[ n = \frac{m}{M} \qquad\qquad N = n \times N_A \]

where \(n\) is the amount in moles, \(m\) the mass in grams, \(M\) the molar mass in g/mol, and \(N\) the number of particles.

So you can move along this chain:

**grams ⇄ moles ⇄ particles**

- Grams to moles: divide by molar mass.
- Moles to particles: multiply by Avogadro's number.
- Particles to moles: divide by Avogadro's number.

## Worked example: molecules in a glass of water

**How many water molecules are in 36.0 g of water?**

1. **Molar mass of water:** \( M = 2(1.008) + 15.999 = 18.015\ \mathrm{g/mol} \)
2. **Moles:**
\[ n = \frac{36.0\ \mathrm{g}}{18.015\ \mathrm{g/mol}} = 1.998\ \mathrm{mol} \approx 2.00\ \mathrm{mol} \]
3. **Molecules:**
\[ N = 1.998 \times 6.022 \times 10^{23} \approx 1.20 \times 10^{24} \text{ molecules} \]

The answer has 3 significant figures because 36.0 g does.

**Going further:** each water molecule has 3 atoms, so the same sample contains about \( 3.61 \times 10^{24} \) atoms.

**Mass of one molecule:** divide the molar mass by Avogadro's number:

\[ \frac{18.015\ \mathrm{g/mol}}{6.022 \times 10^{23}\ \mathrm{mol^{-1}}} \approx 2.99 \times 10^{-23}\ \mathrm{g} \]

## Avogadro's law and the molar volume of a gas

Avogadro's original insight was about gases: equal volumes of different gases, at the same temperature and pressure, contain the same number of particles. A consequence is that one mole of any ideal gas takes up the same volume under the same conditions, called the **molar volume**.

At 0 °C and 1 atmosphere, that volume is about 22.4 litres. So 22.4 L of hydrogen, 22.4 L of oxygen and 22.4 L of carbon dioxide each contain roughly \( 6.022 \times 10^{23} \) molecules, even though their masses are very different (about 2 g, 32 g and 44 g). This lets you add a fourth link to the conversion chain, **litres of gas ⇄ moles**, which is handy in gas stoichiometry. Be careful which standard conditions your course uses: many modern textbooks use 1 bar and 0 °C, giving about 22.7 L.

## Common mistakes

- **Multiplying when you should divide.** Going from particles to moles, divide by \( N_A \). A sanity check helps: the number of particles should always be enormous, and the number of moles usually small.
- **Mixing up atoms and molecules.** One mole of O₂ contains \( 6.022 \times 10^{23} \) molecules but \( 1.204 \times 10^{24} \) oxygen atoms.
- **Using the wrong molar mass.** Add up every atom in the formula, including subscripts and brackets.
- **Thinking a mole is a mass.** A mole is a count. Its mass depends on what you're counting.
- **Calling it a measured value.** Since the 2019 SI redefinition, \( N_A \) is exact by definition.

## A short history

Amedeo Avogadro proposed in 1811 that equal volumes of gases at the same temperature and pressure contain equal numbers of particles. He never calculated the number that bears his name. Johann Josef Loschmidt made the first estimate of molecular sizes in 1865, and Jean Perrin, who measured the constant several ways in the early 1900s (including through Brownian motion), suggested naming it after Avogadro. Perrin's work helped convince remaining sceptics that atoms were real, and earned him the 1926 Nobel Prize in Physics.

Avogadro is one of Sippa's [Chemistry tutors](/app/explore?tag=Chemistry), so you can ask him about his hypothesis directly. The mole comes up everywhere afterwards: in [stoichiometry](/guides/what-is-stoichiometry), [molarity](/guides/how-to-calculate-molarity) and [limiting reactant](/guides/limiting-reactant) problems.

## Practise it with an AI tutor

> Give me five grams-to-molecules problems with different compounds. Let me do each step myself and only check my answers.

> I'm confused about the difference between moles of molecules and moles of atoms. Ask me questions until I can explain it back to you.

> Give me a sense of how big Avogadro's number is with three fresh comparisons, then quiz me on converting between moles and particles.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written using the exact SI value of the Avogadro constant from NIST CODATA and standard textbook treatment (OpenStax Chemistry 2e). All calculations were rechecked with a script.",
  faq: [
    {
      q: "What is Avogadro's number?",
      a: "It's the number of particles in one mole: exactly 6.02214076 × 10²³. With units it's the Avogadro constant, 6.02214076 × 10²³ mol⁻¹.",
    },
    {
      q: "What is a mole in chemistry?",
      a: "A mole is an amount of substance containing 6.02214076 × 10²³ particles. One mole of a substance has a mass in grams equal to its relative molecular mass.",
    },
    {
      q: "How do you convert moles to molecules?",
      a: "Multiply the number of moles by Avogadro's number. For example, 2.00 mol × 6.022 × 10²³ = 1.20 × 10²⁴ molecules.",
    },
    {
      q: "Why is Avogadro's number 6.022 × 10²³?",
      a: "It was chosen so that one mole of a substance has a mass in grams equal to its atomic or molecular mass in daltons. Since 2019 it has been fixed exactly by definition.",
    },
    {
      q: "Did Avogadro discover Avogadro's number?",
      a: "No. Avogadro proposed in 1811 that equal gas volumes contain equal numbers of particles. The number was estimated later by Loschmidt and measured by Perrin, who named it after Avogadro.",
    },
    {
      q: "How many atoms are in a mole of water?",
      a: "One mole of water contains 6.022 × 10²³ molecules, and each molecule has 3 atoms, so about 1.81 × 10²⁴ atoms.",
    },
  ],
  sources: [
    { label: "NIST CODATA: Avogadro constant", url: "https://physics.nist.gov/cgi-bin/cuu/Value?na" },
    {
      label: "BIPM: The International System of Units (SI)",
      url: "https://www.bipm.org/en/measurement-units",
    },
    { label: "OpenStax Chemistry 2e", url: "https://openstax.org/details/books/chemistry-2e" },
  ],
  related: ["what-is-stoichiometry", "how-to-calculate-molarity", "what-is-an-isotope"],
};
