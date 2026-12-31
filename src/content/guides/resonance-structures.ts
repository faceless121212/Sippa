import type { Guide } from "./types";

export const resonanceStructures: Guide = {
  slug: "resonance-structures",
  kind: "explainer",
  title: "Resonance Structures Explained: How to Draw Them and What They Mean",
  seoTitle: "Resonance Structures: How to Draw Them (With Examples)",
  description:
    "What resonance structures are, the rules for drawing them, and worked examples for ozone, nitrate, carbonate and benzene, plus formal charge to rank them.",
  keyword: "resonance structures",
  keywords: [
    "resonance structures",
    "what is resonance in chemistry",
    "what is a resonance structure in chemistry",
    "how to draw resonance structures",
    "resonance hybrid",
    "formal charge",
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  dek: "Ozone has two bonds that should be different lengths, and they aren't. Resonance is how chemists explain molecules that one Lewis structure can't describe.",
  body: String.raw`
## The short answer

**Resonance structures are two or more Lewis structures for the same molecule that differ only in where the electrons go, not where the atoms are.** None of them is the real molecule on its own. The real molecule is a blend of all of them, called the **resonance hybrid**.

You draw them with a double-headed arrow (↔) between them. That arrow does *not* mean the molecule flips back and forth. It means "the truth is somewhere in between these drawings".

## Why one drawing isn't enough: ozone

Try to draw a Lewis structure for ozone, O₃. Three oxygens give 3 × 6 = 18 valence electrons. Put one oxygen in the middle, join it to the other two with single bonds, fill up the outer atoms with lone pairs, and the central oxygen is left with only six electrons. To fix it, you turn one lone pair on an outer oxygen into a second bond.

But which outer oxygen? You could pick the left one or the right one. Both give a perfectly good Lewis structure with one O=O double bond and one O–O single bond.

Here's the problem. A single bond and a double bond have different lengths. In oxygen compounds, an O–O single bond is about 148 pm and the O=O double bond in O₂ is about 121 pm. If ozone really had one of each, you'd measure two different bond lengths.

You don't. Both bonds in ozone are **127.2 pm**, sitting between the two. Each bond behaves like a "one-and-a-half" bond. Neither Lewis structure captures that, so you draw both and say the real thing is the average.

## A way to picture the hybrid

Imagine trying to describe the colour purple to someone who only has a red pen and a blue pen. You can't draw purple. So you draw one picture in red and one in blue and say "it's both at once, mixed evenly".

The key part: purple isn't red some of the time and blue the rest. It's purple all the time. Ozone isn't flipping between two structures either. Its electrons are spread over both bonds permanently. Chemists call these electrons **delocalised**.

## The rules for drawing resonance structures

Once you've drawn one good Lewis structure, you generate the others by moving electrons, following four rules:

1. **Atoms never move.** Only electrons (lone pairs and the second or third bond of a multiple bond) change position. If you have to move an atom or break a single bond, you've drawn a different molecule, not a resonance structure.
2. **Total charge stays the same.** Count it in every structure.
3. **Don't exceed an octet on C, N, O or F.** Second-row atoms can't hold more than eight valence electrons.
4. **You need a π bond or a lone pair next to a π bond.** Resonance happens when there's a double bond to shift. Plain single-bonded molecules like methane have no resonance structures.

In organic chemistry you show the movement with curved arrows: start the arrow at the electrons (a lone pair or a π bond) and point it to where they're going.

## Worked example 1: the nitrate ion, NO₃⁻

**Count electrons:** N has 5, each O has 6, and the 1− charge adds 1. Total = 5 + 18 + 1 = 24.

**Skeleton:** N in the middle, three O around it. Use 6 electrons for three N–O single bonds, then give each O three lone pairs (18 more). That's 24, but N only has 6 electrons around it.

**Fix:** make one N=O double bond from an oxygen lone pair. You can do that with any of the three oxygens, so there are **three** equivalent resonance structures.

**What the hybrid looks like:** each N–O bond is one-third double. The **bond order** is

\[ \text{bond order} = \frac{1 + 1 + 2}{3} = \frac{4}{3} \approx 1.33 \]

and the 1− charge is spread evenly, so each oxygen carries about −⅓. All three N–O bonds are the same length, which is exactly what experiments show.

## Worked example 2: the carbonate ion, CO₃²⁻

Carbonate works the same way. C has 4 valence electrons, the three oxygens have 18, and the 2− charge adds 2, giving 24. Draw three single bonds, fill the oxygens, and carbon is short of an octet. Make one C=O double bond, and again there are three places to put it.

Three equivalent structures, a bond order of 4/3 for every C–O bond, and the 2− charge shared so each oxygen carries about −⅔. This is why chalk and limestone (calcium carbonate) contain carbonate ions with three identical C–O bonds.

## Worked example 3: benzene, C₆H₆

Benzene is the famous one. Draw a hexagon of six carbons, each with one H, and alternate single and double bonds around the ring. Now shift every double bond along by one position: you get a second structure with the doubles and singles swapped.

If benzene really had alternating bonds, it would have three short C=C bonds (about 134 pm) and three long C–C bonds (about 154 pm). Instead, all six bonds are about **139 pm**. That's why benzene is often drawn as a hexagon with a circle inside: the circle stands for six π electrons spread evenly around the whole ring. This spreading makes benzene unusually stable, which is why it reacts much less readily than you'd expect from something with three "double bonds".

## When the structures aren't equal: use formal charge

In ozone, nitrate, carbonate and benzene, all the resonance structures are equivalent, so each contributes equally. Often they aren't, and some structures matter more than others. **Formal charge** tells you which.

\[ \text{formal charge} = V - L - \frac{B}{2} \]

where V is the atom's valence electrons, L is the electrons in its lone pairs, and B is the electrons in its bonds.

The rules for ranking structures:

- **Fewer formal charges is better.** A structure with all zeros beats one with a +1 and a −1.
- **Negative charge belongs on the more electronegative atom.** A −1 on oxygen is better than a −1 on carbon or nitrogen.
- **Avoid like charges on neighbouring atoms.**
- **Every second-row atom should have an octet if possible.**

**Example: carbon dioxide.** The usual structure is O=C=O. Every atom has a formal charge of zero. You *could* also draw ⁺O≡C–O⁻, where the triple-bonded oxygen has formal charge 6 − 2 − 3 = +1 and the single-bonded oxygen has 6 − 6 − 1 = −1. That's a valid resonance structure, but it has two formal charges and a positive charge on oxygen, an electronegative atom. So it contributes very little. The real CO₂ looks almost exactly like O=C=O.

**Check on ozone:** in each ozone structure, the central O has formal charge 6 − 2 − 3 = +1, the single-bonded outer O has 6 − 6 − 1 = −1, and the double-bonded outer O has 0. The charges sum to zero, as they must for a neutral molecule.

## Three mistakes that cost marks

- **Saying the molecule "switches" between structures.** It doesn't. The double-headed arrow means a blend, not a rapid swap. (An equilibrium uses ⇌, a different arrow.)
- **Moving a hydrogen or another atom.** That makes a different compound (an isomer or a tautomer), not a resonance structure.
- **Giving carbon five bonds.** It's easy to do when you push one electron pair in and forget to push another out. Count the bonds on every second-row atom after each arrow.

Resonance relies on the [octet rule](/guides/octet-rule) for drawing the structures in the first place, and it connects to bond polarity in [ionic vs covalent bonds](/guides/ionic-vs-covalent-bonds).

## A little history

Resonance came out of the early quantum-mechanical theory of bonding. **Linus Pauling** developed and popularised it in the 1930s and used it in *The Nature of the Chemical Bond* (1939). The benzene puzzle is older: in 1865 **August Kekulé** proposed the ring of alternating bonds, and later suggested the bonds oscillate between two positions. The modern view replaced that oscillation with a single hybrid. Ask [Dmitri Mendeleev](/app/c/dmitri-mendeleev) or another of the [Chemistry tutors](/app/explore?tag=Chemistry) to quiz you on drawing them.

## Practise it with an AI tutor

> "Give me the formula of a polyatomic ion. Let me draw every resonance structure in words, then tell me the bond order and where the charge sits."

> "Show me two resonance structures for the acetate ion and ask me which contributes more, using formal charge."

> "Quiz me with five pairs of drawings and ask whether each pair are resonance structures or different molecules."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written after reading the top-ranking explanations (Chemistry LibreTexts 8.6, Master Organic Chemistry and Chemistry Steps) and checking bond lengths against those sources. Electron counts, bond orders and formal charges were worked through by hand for each example.",
  faq: [
    {
      q: "What is resonance in chemistry in simple terms?",
      a: "It's the idea that some molecules can't be shown with one Lewis structure. You draw several, which differ only in where the electrons are, and the real molecule is an average of them.",
    },
    {
      q: "Does a molecule switch between its resonance structures?",
      a: "No. The real molecule is a single hybrid all the time. The double-headed arrow means 'a blend of these', not a back-and-forth equilibrium.",
    },
    {
      q: "What are the rules for drawing resonance structures?",
      a: "Don't move atoms, don't break single bonds, keep the total charge the same, never exceed an octet on C, N, O or F, and only move lone pairs and π bonds.",
    },
    {
      q: "How do you know which resonance structure is most stable?",
      a: "Use formal charge. Prefer structures with the fewest formal charges, negative charge on the more electronegative atom, no like charges next to each other, and full octets.",
    },
    {
      q: "How many resonance structures does nitrate have?",
      a: "Three equivalent ones. Each N–O bond has a bond order of 4/3 in the hybrid, and the negative charge is spread over the three oxygens.",
    },
    {
      q: "Why is benzene drawn with a circle?",
      a: "The circle shows that the six π electrons are spread evenly around the ring. All six C–C bonds are the same length, about 139 pm, between a single and a double bond.",
    },
  ],
  sources: [
    {
      label: "Chemistry LibreTexts: 8.6 Resonance Structures",
      url: "https://chem.libretexts.org/Bookshelves/General_Chemistry/Map%3A_Chemistry_-_The_Central_Science_(Brown_et_al.)/08%3A_Basic_Concepts_of_Chemical_Bonding/8.06%3A_Resonance_Structures",
    },
    {
      label: "Master Organic Chemistry: Introduction to resonance",
      url: "https://www.masterorganicchemistry.com/2011/11/23/introduction-to-resonance-hybrids/",
    },
    {
      label: "Chemistry Steps: Rules for drawing resonance structures",
      url: "https://www.chemistrysteps.com/rules-for-drawing-resonance-structures/",
    },
    { label: "Wikipedia: Resonance (chemistry)", url: "https://en.wikipedia.org/wiki/Resonance_(chemistry)" },
  ],
  related: ["octet-rule", "ionic-vs-covalent-bonds", "periodic-trends"],
};
