import type { Guide } from "./types";

export const daltonAtomicTheory: Guide = {
  slug: "dalton-atomic-theory",
  kind: "explainer",
  title: "Dalton's Atomic Theory: The 5 Postulates and What Changed",
  seoTitle: "Dalton's Atomic Theory: Postulates and Limitations",
  description:
    "Dalton's atomic theory explained: the five postulates, the evidence behind them, the law of multiple proportions, and which ideas modern science revised.",
  keyword: "dalton atomic theory",
  keywords: [
    "dalton atomic theory",
    "dalton's atomic theory",
    "dalton's atomic theory postulates",
    "john dalton atomic model",
    "law of multiple proportions",
    "limitations of dalton's atomic theory",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "In the early 1800s, a Manchester schoolteacher turned an ancient philosophical guess into testable science. Most of John Dalton's theory still holds; the parts that don't are just as instructive.",
  body: String.raw`
## What is Dalton's atomic theory?

**Dalton's atomic theory is the idea, set out by John Dalton in the early 1800s, that all matter is made of tiny indivisible particles called atoms, that each element has its own kind of atom, and that chemical reactions rearrange atoms in fixed whole-number ratios.** It was the first atomic theory backed by quantitative measurements, and it turned chemistry into a science of counting.

Greek philosophers such as Democritus had imagined atoms around 2,400 years earlier, but only as a philosophical idea. Dalton's version made predictions about masses you could check in a lab.

## The five postulates

1. **All matter is made of atoms**, which are tiny and indivisible.
2. **All atoms of a given element are identical** in mass and properties.
3. **Atoms of different elements differ** in mass and properties.
4. **Compounds form when atoms of different elements combine** in simple whole-number ratios.
5. **In a chemical reaction, atoms are rearranged**, not created, destroyed or turned into atoms of another element.

## An everyday way to picture it

Think of LEGO. Each colour and shape of brick is an element. You can't make a red brick out of blue ones, and when you build a model (a compound), you snap bricks together in definite patterns: a "water" model always uses two small white bricks and one red one. When you take the model apart and build something else (a reaction), you still have exactly the same bricks. None appear or disappear.

## The evidence Dalton explained

Dalton's theory was powerful because it explained laws chemists had already measured:

- **Conservation of mass** (Lavoisier): if atoms are only rearranged, total mass can't change.
- **Definite proportions** (Proust): a compound always contains the same elements in the same mass ratio, because it always has the same ratio of atoms.
- **Multiple proportions** (Dalton's own law): when two elements form more than one compound, the masses of one element that combine with a fixed mass of the other are in small whole-number ratios.

## Worked example: the law of multiple proportions

Carbon and oxygen form two compounds: carbon monoxide (CO) and carbon dioxide (CO₂). Take 12 g of carbon in each.

| Compound | Mass of carbon | Mass of oxygen combined |
|---|---|---|
| Carbon monoxide | 12 g | 16 g |
| Carbon dioxide | 12 g | 32 g |

The ratio of oxygen masses is

\[ \frac{32\ \mathrm{g}}{16\ \mathrm{g}} = \frac{2}{1} \]

a small whole number. That's exactly what you'd expect if one compound has one oxygen atom per carbon and the other has two. If matter were continuous, there'd be no reason for such neat ratios.

## What modern science changed

Dalton's core idea is still the foundation of chemistry, but three postulates needed revising.

- **Atoms are divisible.** J. J. Thomson discovered the electron in 1897, and Ernest Rutherford's [gold foil experiment](/guides/rutherford-gold-foil-experiment) revealed a tiny nucleus. Atoms are made of protons, neutrons and electrons.
- **Atoms of one element aren't all identical in mass.** [Isotopes](/guides/what-is-an-isotope), discovered in the early 20th century, are atoms of the same element with different numbers of neutrons. Chlorine, for instance, is a mix of chlorine-35 and chlorine-37.
- **Atoms can change into other elements**, though not in chemical reactions. [Radioactive decay](/guides/what-is-radioactivity) and nuclear reactions do turn one element into another.

The statement about chemical reactions survives: in ordinary chemistry, atoms really are just rearranged. That's why we [balance chemical equations](/guides/how-to-balance-chemical-equations).

Dalton also got some ratios wrong. He assumed the simplest possible formula when he had no other information, so he thought water was HO rather than H₂O. Amedeo Avogadro's 1811 hypothesis about gas volumes pointed to the correct formulas, but it took decades to be widely accepted.

## Common mistakes

- **Saying Dalton discovered the atom.** The idea is ancient; Dalton made it scientific and quantitative.
- **Confusing Dalton's model with later ones.** Dalton pictured solid spheres. Thomson's "plum pudding", Rutherford's nuclear model and Bohr's model came later.
- **Thinking the theory was "wrong".** It was incomplete. Its central claims about atoms and fixed ratios remain true.
- **Mixing up definite and multiple proportions.** Definite proportions concern one compound; multiple proportions compare two compounds of the same elements.
- **Forgetting the fixed mass.** The multiple-proportions ratio only works when you compare the masses of one element that combine with the *same* mass of the other.

## A short history

John Dalton (1766–1844) was a self-taught Quaker teacher in Manchester. His interest began with weather and gases; he kept daily meteorological records for most of his life. His study of how gases mix and dissolve led him to think about the relative weights of their particles, and he presented his atomic theory in lectures from around 1803, publishing it in *A New System of Chemical Philosophy* (1808). He also gave the first scientific description of colour blindness, which he had himself; it was long called "Daltonism".

Dalton, Lavoisier and Avogadro are all among Sippa's [Chemistry tutors](/app/explore?tag=Chemistry). Ask Dalton how he weighed atoms he couldn't see.

## Practise it with an AI tutor

> Quiz me on Dalton's five postulates. For each one, ask me whether it still holds today and why.

> Give me two compounds of nitrogen and oxygen with their masses, and walk me through showing the law of multiple proportions. Make me do the division.

> Compare Dalton's, Thomson's and Rutherford's atomic models by asking me questions, then correct my summary.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard chemistry and history-of-science references (OpenStax Chemistry 2e, Britannica). The multiple-proportions example uses rounded atomic masses and was checked by hand.",
  faq: [
    {
      q: "What are the 5 postulates of Dalton's atomic theory?",
      a: "Matter is made of indivisible atoms; atoms of one element are identical; atoms of different elements differ; compounds form from atoms in whole-number ratios; and reactions rearrange atoms without creating or destroying them.",
    },
    {
      q: "What was wrong with Dalton's atomic theory?",
      a: "Atoms are divisible into protons, neutrons and electrons; atoms of the same element can differ in mass (isotopes); and nuclear reactions can change one element into another.",
    },
    {
      q: "What is the law of multiple proportions?",
      a: "When two elements form more than one compound, the masses of one element that combine with a fixed mass of the other are in small whole-number ratios, such as 16 g vs 32 g of oxygen per 12 g of carbon in CO and CO₂.",
    },
    {
      q: "When did Dalton propose his atomic theory?",
      a: "He presented it in lectures from about 1803 and published it in A New System of Chemical Philosophy in 1808.",
    },
    {
      q: "What did Dalton's atomic model look like?",
      a: "Dalton pictured atoms as tiny, solid, indivisible spheres, with each element's atoms having a characteristic mass.",
    },
    {
      q: "Which parts of Dalton's theory are still true?",
      a: "That matter is made of atoms, that elements are defined by their kind of atom, that compounds have fixed ratios of atoms, and that chemical reactions rearrange atoms.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e: Early ideas in atomic theory",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    { label: "Britannica: John Dalton", url: "https://www.britannica.com/biography/John-Dalton" },
    {
      label: "Science History Institute: John Dalton",
      url: "https://www.sciencehistory.org/education/scientific-biographies/john-dalton/",
    },
  ],
  related: ["what-is-an-isotope", "rutherford-gold-foil-experiment", "how-to-balance-chemical-equations"],
};
