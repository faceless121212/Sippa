import type { Guide } from "./types";

export const periodicTrends: Guide = {
  slug: "periodic-trends",
  kind: "explainer",
  title: "Periodic Trends Explained: Atomic Radius, Ionization Energy and Electronegativity",
  seoTitle: "Periodic Trends Explained Simply (With a Chart)",
  description:
    "Periodic trends explained: how atomic radius, ionization energy, electronegativity and electron affinity change across the periodic table, and why.",
  keyword: "periodic trends",
  keywords: [
    "periodic trends",
    "periodic table trends",
    "atomic radius trend",
    "ionization energy trend",
    "electronegativity trend",
    "electronegativity explained",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "The periodic table isn't just a list: its layout predicts how big an atom is, how tightly it holds its electrons and how it bonds. Two ideas explain almost every trend.",
  body: String.raw`
## What are periodic trends?

**Periodic trends are the predictable patterns in atomic properties as you move across a period (left to right) or down a group (top to bottom) of the periodic table.** The four you'll meet most often are atomic radius, ionization energy, electronegativity and electron affinity.

| Property | Across a period (→) | Down a group (↓) |
|---|---|---|
| Atomic radius | Decreases | Increases |
| Ionization energy | Increases | Decreases |
| Electronegativity | Increases | Decreases |
| Electron affinity (energy released) | Generally increases | Generally decreases |
| Metallic character | Decreases | Increases |

The short version: atoms get **smaller and greedier for electrons** toward the top right (fluorine), and **bigger and more willing to lose electrons** toward the bottom left (caesium and francium). Noble gases are usually left out of the electronegativity trend.

## The two ideas behind every trend

### 1. Effective nuclear charge

Moving across a period, each element has one more proton in its nucleus. Electrons are added to the same outer shell, and electrons in the same shell don't shield each other well. So the outer electrons feel a stronger net pull, called the **effective nuclear charge**, \( Z_{\text{eff}} \). A simple estimate is

\[ Z_{\text{eff}} \approx Z - S \]

where \(Z\) is the number of protons and \(S\) is the shielding from inner electrons. Across period 3, \(Z\) rises from 11 (sodium) to 17 (chlorine) while the inner shielding stays about the same, so \( Z_{\text{eff}} \) climbs.

### 2. Number of shells

Moving down a group, each element adds a whole new shell of electrons. The outer electrons are farther from the nucleus and shielded by more inner electrons, so they're held less tightly, even though the nucleus has more protons.

## An everyday way to picture it

Picture the nucleus as a magnet and the outer electrons as paperclips.

- **Across a period**, the magnet gets stronger while the paperclips stay the same distance away. They're pulled in closer (smaller radius) and are harder to remove (higher ionization energy).
- **Down a group**, you put thicker and thicker books between the magnet and the paperclips. The magnet is stronger, but the distance and the books (shielding) win, so the paperclips are easier to pull off.

## The four trends in detail

### Atomic radius

Atomic radius is half the distance between the nuclei of two bonded atoms of the same element. It **decreases across a period** because a higher \( Z_{\text{eff}} \) pulls the electron cloud in, and **increases down a group** because of the extra shells. Lithium is larger than fluorine; caesium is larger than lithium.

### Ionization energy

The first ionization energy is the energy needed to remove one electron from a gaseous atom. It **increases across a period** and **decreases down a group**.

Real values for period 3 (kJ/mol) show the trend and two famous exceptions:

| Na | Mg | Al | Si | P | S | Cl | Ar |
|---|---|---|---|---|---|---|---|
| 496 | 738 | 578 | 787 | 1012 | 1000 | 1251 | 1521 |

- **Mg > Al:** aluminium's outer electron is in a 3p orbital, slightly higher in energy and easier to remove than magnesium's 3s electron.
- **P > S:** in sulfur, one 3p orbital holds a pair of electrons, and their mutual repulsion makes one easier to remove.

Down group 1, the values fall: lithium 520, sodium 496, potassium 419 kJ/mol. That's why potassium reacts with water more violently than sodium.

### Electronegativity

Electronegativity measures how strongly an atom pulls on electrons in a bond. On the Pauling scale, fluorine is the highest at 3.98, oxygen is 3.44, chlorine 3.16, and caesium is among the lowest at about 0.79. It **increases across a period** and **decreases down a group**. The difference in electronegativity between two atoms predicts whether a bond is ionic or covalent (see our guide to [ionic vs covalent bonds](/guides/ionic-vs-covalent-bonds)).

### Electron affinity

Electron affinity is the energy change when a gaseous atom gains an electron. Halogens release the most energy, so they gain electrons readily. The trend is broadly "more energy released across a period, less down a group", but it has more exceptions than the others; chlorine, for example, releases slightly more energy than fluorine.

## Worked example: rank by size and ionization energy

**Question:** Rank Na, Mg and K by atomic radius and by first ionization energy.

1. Na and Mg are in period 3; Mg is to the right, so Mg is **smaller** than Na.
2. K is directly below Na in group 1, with an extra shell, so K is **larger** than Na.
3. Radius: **K > Na > Mg**.
4. Ionization energy runs the opposite way: **Mg > Na > K** (738 > 496 > 419 kJ/mol).

## Common mistakes

- **"More protons means a bigger atom."** Across a period, more protons make the atom smaller.
- **Forgetting the exceptions** to ionization energy (Mg/Al and P/S in period 3, and the matching pairs in period 2).
- **Including noble gases in electronegativity.** They rarely form bonds, so most scales don't give them values.
- **Mixing up electronegativity and electron affinity.** Electronegativity is about pull on shared electrons in a bond; electron affinity is about an isolated atom gaining an electron.

## A short history

Dmitri Mendeleev published his periodic table in 1869, arranging elements by atomic mass and chemical behaviour. Its power was prediction: he left gaps for elements not yet discovered and forecast the properties of "eka-aluminium" and "eka-silicon", later found as gallium and germanium. The trends above are what made those predictions possible. The modern table is ordered by atomic number, an idea that came from Henry Moseley's X-ray work in 1913.

Mendeleev is one of Sippa's [Chemistry tutors](/app/explore?tag=Chemistry); ask him how he decided where to leave the gaps.

## Practise it with an AI tutor

> Give me sets of three elements and ask me to rank them by atomic radius, ionization energy or electronegativity. Explain my mistakes using effective nuclear charge and shielding.

> Why does ionization energy dip from magnesium to aluminium? Lead me to the answer with questions about orbitals.

> Quiz me on the four periodic trends until I can predict them for any two elements on the table.

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard chemistry references (OpenStax Chemistry 2e) using NIST ionization energy data and Pauling electronegativity values. Rankings in the worked example were checked against the data table.",
  faq: [
    {
      q: "What are the 4 main periodic trends?",
      a: "Atomic radius, ionization energy, electronegativity and electron affinity. Metallic character is often taught alongside them.",
    },
    {
      q: "Why does atomic radius decrease across a period?",
      a: "Each step right adds a proton, increasing the effective nuclear charge, while electrons go into the same shell. The stronger pull draws the electron cloud closer.",
    },
    {
      q: "Why does ionization energy decrease down a group?",
      a: "Outer electrons are in shells farther from the nucleus and shielded by more inner electrons, so less energy is needed to remove them.",
    },
    {
      q: "Which element has the highest electronegativity?",
      a: "Fluorine, at 3.98 on the Pauling scale.",
    },
    {
      q: "What is electronegativity in simple terms?",
      a: "It's how strongly an atom pulls shared electrons toward itself in a chemical bond. It increases toward the top right of the periodic table.",
    },
    {
      q: "Why is the ionization energy of magnesium higher than aluminium?",
      a: "Aluminium's outermost electron is in a 3p orbital, which is higher in energy and slightly shielded by the 3s electrons, so it is easier to remove than magnesium's 3s electron.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e: Periodic variations",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
    {
      label: "NIST Atomic Spectra Database: Ionization energies",
      url: "https://physics.nist.gov/PhysRefData/ASD/ionEnergy.html",
    },
    { label: "Royal Society of Chemistry: Periodic table", url: "https://www.rsc.org/periodic-table" },
  ],
  related: ["ionic-vs-covalent-bonds", "what-is-an-isotope", "dalton-atomic-theory"],
};
