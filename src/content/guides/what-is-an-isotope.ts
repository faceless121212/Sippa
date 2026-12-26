import type { Guide } from "./types";

export const whatIsAnIsotope: Guide = {
  slug: "what-is-an-isotope",
  kind: "explainer",
  title: "What Is an Isotope? Definition, Examples and Why They Matter",
  seoTitle: "What Is an Isotope? Simple Definition and Examples",
  description:
    "What is an isotope? A clear definition, everyday examples like carbon-14, how to read isotope notation and how to calculate average atomic mass.",
  keyword: "what is an isotope",
  keywords: [
    "what is an isotope",
    "isotope definition",
    "isotopes examples",
    "isotope notation",
    "average atomic mass",
    "what are isotopes",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Same element, different weight. Isotopes explain why the periodic table lists atomic masses like 35.45, how carbon dating works and why some atoms are radioactive.",
  body: String.raw`
## What is an isotope?

**An isotope is a version of an element whose atoms have the same number of protons but a different number of neutrons.** Because the proton count decides which element an atom is, every isotope of carbon is still carbon. What changes is the mass, and sometimes whether the nucleus is stable.

Carbon is the classic example. Every carbon atom has 6 protons. Most carbon atoms also have 6 neutrons, giving carbon-12. About 1% have 7 neutrons (carbon-13), and a tiny trace have 8 neutrons (carbon-14). All three behave almost identically in chemical reactions, because chemistry is driven by electrons, and the number of electrons in a neutral atom matches the number of protons.

## An everyday way to picture it

Think of three cars of the same model. Same engine, same seats, same steering: they drive the same way. One is carrying an empty boot, one a suitcase, one two suitcases. They are the same car, just different weights.

Isotopes are like that. The "model" is set by the protons (the atomic number). The neutrons are extra luggage in the nucleus: they add mass but barely change how the atom reacts. That's why you can't separate isotopes with ordinary chemistry. You need methods that sort by mass, such as mass spectrometry or centrifuges.

## Isotope notation: how to read it

Isotopes are written in two common ways.

- **Name and mass number:** carbon-14, uranium-235, chlorine-37.
- **Nuclear notation:** the mass number top left and the atomic number bottom left of the symbol, as in \( {}^{14}_{6}\mathrm{C} \).

The **mass number** \(A\) is protons plus neutrons. The **atomic number** \(Z\) is the number of protons. So the number of neutrons \(N\) is:

\[ N = A - Z \]

For \( {}^{14}_{6}\mathrm{C} \): \( N = 14 - 6 = 8 \) neutrons. For uranium-235, with \(Z = 92\): \( N = 235 - 92 = 143 \) neutrons.

## Worked example: average atomic mass of chlorine

The periodic table lists chlorine's atomic mass as about 35.45, not a whole number. That's because natural chlorine is a mixture of two stable isotopes:

| Isotope | Mass (u) | Natural abundance |
|---|---|---|
| Chlorine-35 | 34.969 | 75.78% |
| Chlorine-37 | 36.966 | 24.22% |

The average atomic mass is the abundance-weighted mean:

\[ \bar{m} = (0.7578)(34.969) + (0.2422)(36.966) \]

Step by step:

1. \( 0.7578 \times 34.969 \approx 26.50 \)
2. \( 0.2422 \times 36.966 \approx 8.953 \)
3. Add them: \( 26.50 + 8.953 \approx 35.45 \) u

That matches the periodic table. The same method works for any element: convert each percentage to a decimal, multiply by that isotope's mass, and add.

## Stable and radioactive isotopes

Some combinations of protons and neutrons are stable forever, as far as we can tell. Others are **radioactive**: the nucleus eventually decays, giving off radiation and turning into a different nucleus. Carbon-12 and carbon-13 are stable; carbon-14 is radioactive with a half-life of about 5,730 years.

Radioactive isotopes are used every day:

- **Carbon dating.** Living things keep topping up their carbon-14. After death, it decays at a known rate, so the remaining amount dates bones, wood and cloth up to roughly 50,000 years old.
- **Medicine.** Technetium-99m is widely used in diagnostic imaging, and iodine-131 treats some thyroid conditions.
- **Energy.** Uranium-235 can sustain a fission chain reaction in nuclear reactors.
- **Smoke detectors.** Many use a tiny amount of americium-241.

Stable isotopes are useful too. Ratios of oxygen-18 to oxygen-16 in ice cores help scientists reconstruct past climates.

## Common mistakes

- **Mixing up isotopes and ions.** Isotopes differ in neutrons. Ions differ in electrons and carry a charge. Na⁺ is an ion; sodium-24 is an isotope.
- **Thinking isotopes are different elements.** Change the protons and you change the element. Change only the neutrons and you have an isotope.
- **Using the mass number as the atomic mass.** The mass number is a whole-number count (35). The isotope's actual mass is slightly different (34.969 u) because of nuclear binding energy.
- **Forgetting to convert percentages.** In average-mass calculations, 75.78% is 0.7578, not 75.78.
- **Assuming all isotopes are radioactive.** Most elements have at least one stable isotope; only some isotopes decay.

## A short history

The word "isotope" was coined in 1913 for the chemist Frederick Soddy by Margaret Todd, from the Greek for "same place", because isotopes sit in the same place on the periodic table. Soddy had noticed that some radioactive substances were chemically identical but had different masses. The discovery of the neutron by James Chadwick in 1932 finally explained why.

The path there ran through earlier pioneers. Marie Curie's work on radioactivity revealed that atoms could change, and Ernest Rutherford's experiments showed that atoms have a tiny, dense nucleus. You can ask both of them about it on Sippa's [Chemistry tutors](/app/explore?tag=Chemistry) page, or read our guides to [radioactivity](/guides/what-is-radioactivity) and the [gold foil experiment](/guides/rutherford-gold-foil-experiment).

## Practise it with an AI tutor

Isotope questions are perfect for practice, because they combine a definition with a little arithmetic. Try prompts like these with any AI tutor:

> Quiz me on isotopes: give me five atoms in nuclear notation and ask me for the protons, neutrons and electrons. Don't give the answers until I've tried.

> Copper has two stable isotopes, copper-63 and copper-65. Give me their masses and abundances, then walk me through the average atomic mass one step at a time, asking me to do each step.

> Explain the difference between an isotope and an ion with an example, then test me with three tricky questions.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard introductory chemistry definitions (OpenStax Chemistry 2e) and IUPAC isotope data. The worked example was recalculated with a script before publishing.",
  faq: [
    {
      q: "What is an isotope in simple terms?",
      a: "An isotope is a version of an element with the same number of protons but a different number of neutrons, so it has a different mass but behaves almost the same chemically.",
    },
    {
      q: "What is an example of an isotope?",
      a: "Carbon-12, carbon-13 and carbon-14 are isotopes of carbon. All have 6 protons; they have 6, 7 and 8 neutrons respectively.",
    },
    {
      q: "Are all isotopes radioactive?",
      a: "No. Many isotopes are stable, such as carbon-12 and carbon-13. Others, like carbon-14 and uranium-235, are radioactive and decay over time.",
    },
    {
      q: "What is the difference between an isotope and an ion?",
      a: "Isotopes differ in the number of neutrons. Ions differ in the number of electrons, which gives them an electric charge.",
    },
    {
      q: "How do you find the number of neutrons in an isotope?",
      a: "Subtract the atomic number (protons) from the mass number. Carbon-14 has 14 − 6 = 8 neutrons.",
    },
    {
      q: "Why is atomic mass not a whole number?",
      a: "Because the atomic mass on the periodic table is a weighted average of an element's natural isotopes. Chlorine is about 76% chlorine-35 and 24% chlorine-37, giving 35.45.",
    },
  ],
  sources: [
    { label: "OpenStax Chemistry 2e", url: "https://openstax.org/details/books/chemistry-2e" },
    { label: "IUPAC Commission on Isotopic Abundances and Atomic Weights", url: "https://www.ciaaw.org" },
    { label: "Britannica: Isotope", url: "https://www.britannica.com/science/isotope" },
  ],
  related: ["what-is-radioactivity", "avogadros-number", "dalton-atomic-theory"],
};
