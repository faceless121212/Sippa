import type { Guide } from "./types";

export const plancksConstant: Guide = {
  slug: "plancks-constant",
  kind: "explainer",
  title: "Planck's Constant: Value, Meaning and Why It Matters",
  seoTitle: "Planck's Constant: Value, Units and Meaning",
  description:
    "Planck's constant explained: its exact value 6.62607015 × 10⁻³⁴ J·s, what it means, E = hf, the photoelectric effect, and a worked photon-energy example.",
  keyword: "planck's constant",
  keywords: [
    "planck's constant",
    "planck constant value",
    "value of h",
    "e = hf",
    "reduced planck constant",
    "photon energy formula",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "One tiny number marks the line between everyday physics and the quantum world. Here's what Planck's constant is, where it came from, and how to use it.",
  body: String.raw`
## What is Planck's constant?

**Planck's constant, \(h\), is the fundamental constant that links the energy of a photon to its frequency.** It sets the size of the "packets" (quanta) that energy comes in at the atomic scale. Its value is exactly:

\[ h = 6.62607015 \times 10^{-34}\ \text{J·s} \]

That value is *exact* because since 2019 the kilogram itself has been defined by fixing \(h\) at this number. More on that below.

The **reduced Planck constant**, written \(\hbar\) ("h-bar"), is \(h\) divided by \(2\pi\):

\[ \hbar = \frac{h}{2\pi} \approx 1.054571817 \times 10^{-34}\ \text{J·s} \]

It turns up constantly in quantum mechanics because so much of it involves angular frequency and rotation.

## The intuition: energy comes in steps

In everyday life, energy seems continuous. You can turn a dimmer switch smoothly, and a car can have any speed. But at the scale of atoms, energy comes in discrete steps, like a staircase rather than a ramp. Planck's constant sets the size of those steps.

Because \(h\) is so incredibly small, about 0.000…0006626 with 33 zeros after the decimal point, the steps are far too fine to notice in a falling apple or a moving car. That's why classical physics works so well for everyday objects, and why quantum effects only become obvious for atoms, electrons and light.

## The key formula: E = hf

The energy of a single photon is:

\[ E = hf = \frac{hc}{\lambda} \]

where \(f\) is the frequency of the light, \(\lambda\) its wavelength and \(c = 299{,}792{,}458\) m/s the speed of light. Higher frequency (bluer light) means more energetic photons, and lower frequency (redder light, infrared, radio) means less energetic ones.

Planck's constant also appears in:
- **The de Broglie wavelength** of a particle, \(\lambda = \dfrac{h}{p}\): matter behaves like a wave too.
- **Heisenberg's uncertainty principle**, \(\Delta x\,\Delta p \ge \dfrac{\hbar}{2}\): you can't know position and momentum perfectly at the same time.
- **The energy levels of atoms**, which is why each element gives off light at its own distinct colours.

## Worked example: the energy of a green photon

What is the energy of a photon of green light with a wavelength of 500 nm?

1. Convert the wavelength: \(500\ \text{nm} = 500 \times 10^{-9}\ \text{m}\).
2. Apply \(E = \dfrac{hc}{\lambda}\):
\[ E = \frac{(6.626 \times 10^{-34})(2.998 \times 10^{8})}{500 \times 10^{-9}} \approx 3.97 \times 10^{-19}\ \text{J} \]
3. Convert to electronvolts (1 eV = \(1.602 \times 10^{-19}\) J): \(E \approx 2.48\ \text{eV}\).

**Photoelectric follow-up:** sodium needs about 2.28 eV (its "work function") to release an electron. A 400 nm violet photon carries about 3.10 eV, so ejected electrons leave with up to \(3.10 - 2.28 \approx 0.82\ \text{eV}\) of kinetic energy. Red light at 700 nm (about 1.77 eV) can't free any electrons, however bright it is. This is exactly what classical wave theory couldn't explain.

## Where it came from: Planck and Einstein

In 1900, Max Planck was trying to explain the spectrum of light given off by hot objects ("black-body radiation"). Classical physics predicted, absurdly, that a hot object should emit infinite energy at short wavelengths. Planck found he could match the experiments only by assuming that energy is emitted in packets of size \(hf\). He saw this at first as a mathematical trick.

In 1905 Albert Einstein took it literally. Light itself is made of quanta (later called photons), which explained the photoelectric effect. Einstein won the 1921 Nobel Prize in Physics for this, and Planck had received the 1918 prize for discovering energy quanta. Together their work launched quantum mechanics.

## Planck's constant and the kilogram

For over a century the kilogram was defined by a metal cylinder kept in a vault near Paris. In 2019 the definition changed: scientists fixed the exact value of \(h\), and since its unit J·s = kg·m²/s, the kilogram is now defined through it and the definitions of the metre and second. Instruments called Kibble balances measure mass by comparing mechanical and electrical power, using \(h\).

## Common mistakes

- **Mixing up \(h\) and \(\hbar\).** They differ by a factor of \(2\pi\). Check which one your formula uses.
- **Forgetting to convert nanometres** to metres (multiply by \(10^{-9}\)).
- **Confusing joules and electronvolts.** Photon energies are often easier to read in eV.
- **Thinking brighter light means more energetic photons.** Brightness means *more* photons. Energy per photon depends only on frequency.

## Learn it from the people who found it

Planck's constant connects some of the most famous names in physics. Ask an AI portrayal of Max Planck how he reluctantly started a revolution, or explore black-body radiation with our [Physics tutors](/app/explore?tag=Physics).

## Practice problems

Use \(h = 6.626 \times 10^{-34}\ \text{J·s}\), \(c = 2.998 \times 10^8\ \text{m/s}\) and \(1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}\).

1. What is the energy of a red photon with wavelength 700 nm?
   **Answer:** \(E = \dfrac{hc}{\lambda} = \dfrac{(6.626 \times 10^{-34})(2.998 \times 10^8)}{700 \times 10^{-9}} \approx 2.84 \times 10^{-19}\ \text{J} \approx 1.77\ \text{eV}\).
2. A photon carries 3.0 eV. What is its frequency?
   **Answer:** \(f = E/h = (3.0 \times 1.602 \times 10^{-19}) / (6.626 \times 10^{-34}) \approx 7.25 \times 10^{14}\ \text{Hz}\), in the violet part of the spectrum.
3. A 1 mW laser pointer emits red light at 650 nm. How many photons does it send out each second?
   **Answer:** One photon carries \(hc/\lambda \approx 3.06 \times 10^{-19}\ \text{J}\), so the count is \(10^{-3} / 3.06 \times 10^{-19} \approx 3.3 \times 10^{15}\) photons per second.
4. A microwave oven uses 2.45 GHz radiation. How much energy does one microwave photon carry?
   **Answer:** \(E = hf \approx 1.62 \times 10^{-24}\ \text{J}\), about \(10^{-5}\) eV. That is roughly 100,000 times less than a visible photon, which is why microwaves warm food but cannot break chemical bonds the way ultraviolet light can.

## Why the number is so small

Planck's constant is tiny because everyday objects contain astronomically many quanta. A 60 W light bulb gives off on the order of \(10^{20}\) photons every second, so the steps between energy levels are far too fine to notice. Only for single atoms, electrons and photons does the graininess of energy become obvious. This is also why classical physics works so well for cars, planets and bridges: quantum effects are still there, but averaged over so many particles that they blur into smooth behaviour.

## Practise it with an AI tutor

> "Give me three photon-energy problems in different units (nm, Hz, eV). Make me choose between E = hf and E = hc/λ myself."
>
> "Explain why red light can't trigger the photoelectric effect however bright it is, then quiz me on it."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Constant values are the exact SI values listed by NIST (CODATA). The explanations follow OpenStax University Physics Vol. 3, and the photon and photoelectric examples were checked numerically.",
  faq: [
    {
      q: "What is the value of Planck's constant?",
      a: "Exactly 6.62607015 × 10⁻³⁴ joule-seconds (J·s). The reduced constant ħ = h/2π ≈ 1.054571817 × 10⁻³⁴ J·s.",
    },
    {
      q: "What does Planck's constant represent?",
      a: "It's the ratio between a photon's energy and its frequency (E = hf), and it sets the scale at which quantum effects appear.",
    },
    {
      q: "What are the units of Planck's constant?",
      a: "Joule-seconds (J·s), which is equivalent to kg·m²/s. In electronvolts it's about 4.136 × 10⁻¹⁵ eV·s.",
    },
    {
      q: "Who discovered Planck's constant?",
      a: "Max Planck introduced it in 1900 to explain black-body radiation. Einstein extended the idea to light quanta in 1905.",
    },
    {
      q: "Why is Planck's constant so small?",
      a: "In SI units, which are built around everyday scales, quantum effects are tiny. The small value is why quantum behaviour isn't noticeable for everyday objects.",
    },
    {
      q: "How is Planck's constant used to define the kilogram?",
      a: "Since 2019, h has a fixed exact value, and because its unit includes the kilogram, the kilogram is defined from h, the metre and the second.",
    },
  ],
  sources: [
    { label: "NIST: Planck constant (CODATA value)", url: "https://physics.nist.gov/cgi-bin/cuu/Value?h" },
    {
      label: "OpenStax University Physics Vol. 3: Photons and matter waves",
      url: "https://openstax.org/details/books/university-physics-volume-3",
    },
    { label: "Britannica: Planck's constant", url: "https://www.britannica.com/science/Plancks-constant" },
  ],
  related: ["physics-formulas", "theory-of-relativity-explained", "what-is-energy"],
};
