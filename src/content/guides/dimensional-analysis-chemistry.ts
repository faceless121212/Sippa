import type { Guide } from "./types";

export const dimensionalAnalysisChemistry: Guide = {
  slug: "dimensional-analysis-chemistry",
  kind: "explainer",
  title: "Dimensional Analysis in Chemistry: The Factor-Label Method Step by Step",
  seoTitle: "Dimensional Analysis in Chemistry: Step-by-Step Guide",
  description:
    "How dimensional analysis (the factor-label method) works in chemistry, with worked unit conversions from grams to moles to particles and the mistakes to avoid.",
  keyword: "dimensional analysis chemistry",
  keywords: [
    "dimensional analysis chemistry",
    "dimensional analysis",
    "factor label method",
    "unit conversion chemistry",
    "conversion factors chemistry",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "If you can multiply fractions, you can do almost every chemistry calculation. Dimensional analysis is the trick that keeps the units honest.",
  body: String.raw`
## The short answer

**Dimensional analysis is a method of converting between units by multiplying by conversion factors, fractions equal to 1, arranged so the unwanted units cancel and only the units you want remain.** It's also called the **factor-label method** or **unit-factor method**.

In chemistry it does most of the heavy lifting: grams to moles, moles to particles, millilitres to litres, concentration to amount. Get comfortable with it and stoichiometry becomes bookkeeping.

## The intuition

You already do this. If there are 12 eggs in a dozen and you have 3 dozen, you have 36 eggs:

\[ 3 \text{ dozen} \times \frac{12 \text{ eggs}}{1 \text{ dozen}} = 36 \text{ eggs} \]

The fraction 12 eggs / 1 dozen equals 1 (they're the same amount), so multiplying by it changes the units without changing the quantity. "Dozen" appears on the top and the bottom, so it cancels.

That's the whole method. Chemistry just has more kinds of "dozen": a mole is a chemist's dozen of \( 6.02214076 \times 10^{23} \) particles.

## The method

1. **Write down what you're given**, with its unit.
2. **Write down the unit you want.**
3. **Choose conversion factors** that link the two. Each one is a true equality written as a fraction: 1 L / 1000 mL, 1 mol / 58.44 g, and so on.
4. **Arrange each fraction** so the unit you want to cancel is on the *opposite* side (bottom if it's currently on top).
5. **Cancel units, then multiply** across the top and divide by the bottom.
6. **Check the answer** for sensible size and the right [significant figures](/guides/significant-figures-rules).

Each fraction can be flipped. Whether you write 1 L / 1000 mL or 1000 mL / 1 L depends only on which unit needs to cancel.

## Worked example 1: grams to particles

**Problem:** How many formula units are in 25.0 g of table salt, NaCl?

The molar mass of NaCl is 22.99 + 35.45 = 58.44 g/mol. You need two factors: grams → moles, then moles → particles using [Avogadro's number](/guides/avogadros-number).

\[ 25.0 \text{ g} \times \frac{1 \text{ mol}}{58.44 \text{ g}} \times \frac{6.022 \times 10^{23} \text{ units}}{1 \text{ mol}} = 2.58 \times 10^{23} \text{ units} \]

Grams cancel with grams, moles cancel with moles, and you're left with formula units. The intermediate value is 0.428 mol; keep the extra digits in your calculator until the end.

## Worked example 2: a multi-step conversion

**Problem:** A car travels at 65 miles per hour. What is that in metres per second? (1 mile = 1609.344 m exactly.)

\[ \frac{65 \text{ mi}}{1 \text{ h}} \times \frac{1609.344 \text{ m}}{1 \text{ mi}} \times \frac{1 \text{ h}}{3600 \text{ s}} = 29 \text{ m/s} \]

Miles cancel on the top and bottom, hours cancel, and metres per second remain. (The exact value is 29.06; 65 has two significant figures, so 29 m/s.)

## Worked example 3: solution chemistry

**Problem:** What mass of NaCl do you need to make 500 mL of a 0.250 mol/L solution?

\[ 500 \text{ mL} \times \frac{1 \text{ L}}{1000 \text{ mL}} \times \frac{0.250 \text{ mol}}{1 \text{ L}} \times \frac{58.44 \text{ g}}{1 \text{ mol}} = 7.31 \text{ g} \]

Notice that concentration, 0.250 mol/L, is itself a conversion factor between litres and moles. Molar mass is a factor between moles and grams. Seeing every quantity with a "per" in it as a conversion factor is the big unlock. For more on this, see [how to calculate molarity](/guides/how-to-calculate-molarity).

## Squared and cubed units

When a unit is squared or cubed, the conversion factor must be too. There are 100 cm in a metre, but:

\[ 1 \text{ m}^3 \times \left( \frac{100 \text{ cm}}{1 \text{ m}} \right)^3 = 1{,}000{,}000 \text{ cm}^3 \]

Forgetting to cube the factor is one of the most common errors in density and gas problems. Useful facts: 1 mL = 1 cm³, and 1 L = 1 dm³ = 1000 cm³.

## Common mistakes

- **Fraction upside down.** If units don't cancel, flip the factor. Units that multiply up (g × g) are a red flag.
- **Leaving units out.** Writing just numbers removes the built-in error check that makes the method useful.
- **Using a mole ratio from an unbalanced equation.** In stoichiometry, the coefficients are conversion factors, so the equation must be balanced first.
- **Not cubing or squaring factors** for area and volume.
- **Rounding at every step.** Round once, at the end.
- **Mixing up exact and measured numbers.** Defined conversions (1000 mL = 1 L) don't limit significant figures; measured values do.

## Where it comes from

Checking that both sides of an equation have the same dimensions is an old idea in physics; **Joseph Fourier** discussed dimensions systematically in 1822. The chemistry classroom version, chaining conversion factors, became standard teaching in the 20th century. It sits on foundations laid by **Amedeo Avogadro**, whose hypothesis led to the mole, and **John Dalton**, who first tabulated relative atomic weights. You can ask AI portrayals of both in Sippa's [Chemistry tutors](/app/explore?tag=Chemistry).

## Practise it with an AI tutor

> "Give me five dimensional analysis problems in chemistry, from one step to four steps. Make me write every conversion factor with units before you check my answer."

> "I keep putting conversion factors upside down. Ask me questions that help me see which way they should go."

> "Give me a problem that converts cm³ to m³ so I practise cubing the conversion factor."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard general-chemistry teaching of the factor-label method (OpenStax Chemistry 2e, section 1.6). All three worked examples were checked numerically; the mile and Avogadro constant use exact defined values.",
  faq: [
    {
      q: "What is dimensional analysis in chemistry?",
      a: "It is a way of converting units by multiplying by conversion factors arranged so unwanted units cancel, leaving the unit you want.",
    },
    {
      q: "Is dimensional analysis the same as the factor-label method?",
      a: "Yes. Factor-label method, unit-factor method and dimensional analysis all describe the same technique in chemistry classes.",
    },
    {
      q: "How do you know which way to write a conversion factor?",
      a: "Put the unit you want to get rid of on the opposite side of the fraction from where it currently sits, so it cancels.",
    },
    {
      q: "How do you convert grams to moles using dimensional analysis?",
      a: "Multiply the mass by 1 mol over the molar mass in grams. For 25.0 g of NaCl: 25.0 g × 1 mol / 58.44 g = 0.428 mol.",
    },
    {
      q: "Do conversion factors affect significant figures?",
      a: "Exact, defined conversions such as 1000 mL = 1 L do not. Measured quantities, including molar masses to a given precision, do.",
    },
    {
      q: "Why is dimensional analysis important?",
      a: "It organises multi-step calculations and catches errors: if the units don't come out right, the setup is wrong.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    {
      label: "NIST: SI units and conversion factors",
      url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion",
    },
    { label: "Khan Academy: Chemistry", url: "https://www.khanacademy.org/science/chemistry" },
  ],
  related: ["avogadros-number", "how-to-calculate-molarity", "what-is-stoichiometry"],
};
