import type { Guide } from "./types";

export const octetRule: Guide = {
  slug: "octet-rule",
  kind: "explainer",
  title: "The Octet Rule: How Atoms Form Ions (and When the Rule Breaks)",
  seoTitle: "The Octet Rule: Ions, Examples and Exceptions",
  description:
    "What the octet rule says, how to predict an ion from its group, why Na⁺ and Cl⁻ form, the duet rule, and the exceptions: boron, odd electrons and sulfur.",
  keyword: "octet rule",
  keywords: [
    "octet rule",
    "what is octet in chemistry",
    "what is an ion in chemistry",
    "ions and the octet rule",
    "exceptions to the octet rule",
    "2 8 8 rule",
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  dek: "Sodium is a soft metal that fizzes in water. Chlorine is a choking green gas. Together they make table salt. The octet rule explains why they swap exactly one electron to do it.",
  body: String.raw`
## The short answer

**The octet rule says atoms tend to gain, lose or share electrons until they have eight electrons in their outer shell**, the same arrangement as the nearest noble gas. Noble gases like neon and argon barely react at all, and a full outer shell of eight is the reason.

An atom that gains or loses electrons ends up with a charge, and a charged atom is called an **ion**:

- Lose electrons → more protons than electrons → **positive ion (cation)**
- Gain electrons → more electrons than protons → **negative ion (anion)**

## The classic example: sodium chloride

Sodium has 11 electrons, arranged 2, 8, 1. That lone outer electron is easy to lose. Lose it and sodium's electrons are 2, 8, exactly like neon. It becomes **Na⁺**.

Chlorine has 17 electrons, arranged 2, 8, 7. It's one short of eight. Gain one and it's 2, 8, 8, like argon. It becomes **Cl⁻**.

Put them together and sodium hands its outer electron to chlorine. The two oppositely charged ions attract each other and pack into the cube-shaped crystals you see in a salt shaker.

Here's the detail most explanations leave out: **losing that electron actually costs sodium energy** (about 5.1 eV per atom). Chlorine gives some back when it gains an electron (about 3.6 eV), but not enough to cover the cost. The real payoff is the strong attraction between Na⁺ and Cl⁻ in the crystal, which releases far more energy than the transfer used. So "atoms want eight electrons" is a handy shorthand, not the whole truth. The full shell makes the ion stable; the attraction between ions is what makes the reaction worthwhile.

## Predicting an ion from the periodic table

For main-group elements, the group number tells you almost everything. Count the outer electrons, then ask: is it easier to lose them all, or gain enough to reach eight?

| Group | Outer electrons | What happens | Typical ion | Examples |
|---|---|---|---|---|
| 1 | 1 | loses 1 | +1 | Li⁺, Na⁺, K⁺ |
| 2 | 2 | loses 2 | +2 | Mg²⁺, Ca²⁺ |
| 13 | 3 | loses 3 | +3 | Al³⁺ |
| 15 | 5 | gains 3 | −3 | N³⁻, P³⁻ |
| 16 | 6 | gains 2 | −2 | O²⁻, S²⁻ |
| 17 | 7 | gains 1 | −1 | F⁻, Cl⁻, Br⁻ |
| 18 | 8 | nothing | none | He, Ne, Ar |

Group 14 (carbon, silicon) sits in the middle with four outer electrons. Losing or gaining four would take too much energy, so these elements usually **share** electrons in covalent bonds instead of forming ions.

**Rule of thumb:** metals on the left lose electrons and form cations. Non-metals on the right gain electrons and form anions. That's why the formula of a compound like magnesium oxide is MgO (Mg²⁺ and O²⁻ balance) and aluminium oxide is Al₂O₃ (two Al³⁺ give +6, three O²⁻ give −6).

## Worked example: predict the ions and the formula

**Problem.** What ions do calcium and fluorine form, and what is the formula of calcium fluoride?

**Step 1: calcium.** Atomic number 20, electrons 2, 8, 8, 2. Two outer electrons, so it loses both: **Ca²⁺** (now 2, 8, 8, like argon).

**Step 2: fluorine.** Atomic number 9, electrons 2, 7. One short of an octet, so it gains one: **F⁻** (now 2, 8, like neon).

**Step 3: balance the charges.** One Ca²⁺ needs two F⁻ to cancel its +2. Formula: **CaF₂**.

**Step 4: sanity check.** Fluorite, the mineral, really is CaF₂. Good.

That 2, 8, 8, 2 pattern is what people mean by the "2 8 8 rule" you'll see in GCSE-style notes. It works for the first 20 elements. From potassium onwards the d subshell gets involved and the third shell can hold up to 18, which is where the "2, 8, 18" pattern comes from.

## Octets in covalent bonds

Atoms don't have to transfer electrons to reach eight. In a covalent bond, a shared pair counts towards **both** atoms' octets.

- In **methane (CH₄)**, carbon shares four pairs with four hydrogens. Carbon counts all eight shared electrons as its own; each hydrogen counts two.
- In **carbon dioxide (O=C=O)**, each double bond is two shared pairs. Carbon has four pairs around it, and each oxygen has two shared pairs plus two lone pairs, eight in total.

This is how you check a Lewis structure: count the electrons around each atom, including shared ones, and make sure the second-row atoms (C, N, O, F) each reach eight. When one Lewis structure can't do that neatly, you may need [resonance structures](/guides/resonance-structures). For when sharing becomes transfer, see [ionic vs covalent bonds](/guides/ionic-vs-covalent-bonds).

## Hydrogen and helium: the duet rule

Hydrogen and helium only have the first shell, which holds **two** electrons, not eight. So hydrogen is "full" with two: it shares one pair in H₂, H₂O or CH₄ and that's enough. Lithium forms Li⁺ with the helium arrangement of just two electrons, which is a duet, not an octet. Questions about H often try to catch you on this.

## When the octet rule breaks

The octet rule is a rule of thumb, and there are three well-known ways it fails.

**1. Too few electrons (incomplete octets).** Boron and beryllium often stop short. In **BF₃**, boron has only three bonds and six electrons around it. That gap is why BF₃ grabs a lone pair from ammonia so readily: it's hungry for the missing pair.

**2. Odd numbers of electrons (free radicals).** **Nitrogen monoxide (NO)** has 5 + 6 = 11 valence electrons. You can't pair 11 electrons into octets, so one atom always ends up with seven. Molecules like this, with an unpaired electron, tend to be very reactive.

**3. More than eight (expanded octets).** Elements in period 3 and below can hold more than eight around them. In **sulfur hexafluoride (SF₆)** sulfur makes six bonds, so 12 electrons surround it. **Phosphorus pentachloride (PCl₅)** has 10 around phosphorus. Second-row elements like C, N and O never do this.

Transition metals mostly ignore the octet rule altogether. Iron, for example, commonly forms both Fe²⁺ and Fe³⁺, and neither has a noble-gas arrangement.

## Three mistakes that cost marks

- **Giving a group 2 metal a −2 charge.** Metals lose electrons. Mg forms Mg²⁺, never Mg²⁻.
- **Forgetting the duet for hydrogen.** Two electrons is full for H.
- **Saying the ion "becomes" a noble gas.** Na⁺ has neon's electron arrangement, but it's still sodium: it has 11 protons, not 10.

The way ionisation energy and atomic size change across the table explains *why* the left side loses and the right side gains. That's in [periodic trends](/guides/periodic-trends).

## A little history

In 1904 the German chemist **Richard Abegg** noticed that the highest positive and negative charges an element shows often differ by eight. **Gilbert N. Lewis** built that into his model of shared electron pairs in 1916, picturing atoms as cubes with electrons at the eight corners. **Irving Langmuir** expanded the idea and gave it the name "octet" in 1919. Long before that, **Dmitri Mendeleev** had arranged the elements into groups with matching chemistry without knowing electrons existed. You can ask [Mendeleev](/app/c/dmitri-mendeleev) how he spotted the patterns, or [John Dalton](/app/c/john-dalton) how he imagined atoms combining.

## Practise it with an AI tutor

> "Give me ten elements and ask me what ion each forms and why. Then make me write formulas for compounds between them."

> "Show me a molecule like BF₃, NO or SF₆ and ask me how it breaks the octet rule."

> "Ask me to draw the Lewis structure of water in words and count the electrons around each atom."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written after reading the top-ranking explanations (Wikipedia's octet rule article and Chemistry LibreTexts 6.2 Ions and the Octet Rule) and the People Also Ask questions for this search. The ionisation energy and electron affinity values for sodium and chlorine are from those sources; electron counts and formulas were checked for each example.",
  faq: [
    {
      q: "What is the octet rule in simple terms?",
      a: "Atoms tend to gain, lose or share electrons until they have eight in their outer shell, the stable arrangement of a noble gas.",
    },
    {
      q: "What is an ion in chemistry?",
      a: "An atom or group of atoms with an electric charge because it has gained or lost electrons. Losing electrons gives a positive ion (cation); gaining them gives a negative ion (anion).",
    },
    {
      q: "What is the 2 8 8 rule in chemistry?",
      a: "It's the electron arrangement for the first 20 elements: up to 2 electrons in the first shell, 8 in the second and 8 in the third before the fourth shell starts. Calcium, for example, is 2, 8, 8, 2.",
    },
    {
      q: "Which elements don't follow the octet rule?",
      a: "Hydrogen and helium (full with two), boron and beryllium (often fewer than eight), molecules with an odd number of electrons such as NO, and period 3 elements like phosphorus and sulfur that can hold more than eight.",
    },
    {
      q: "How do I know if a compound is ionic or covalent?",
      a: "A metal with a non-metal usually transfers electrons and forms an ionic compound. Two non-metals usually share electrons covalently. Electronegativity difference gives a more precise test.",
    },
    {
      q: "Why do metals form positive ions?",
      a: "Metals have only one to three outer electrons, so it takes less energy to lose them than to gain five or more. Losing them leaves a full shell underneath.",
    },
  ],
  sources: [
    { label: "Wikipedia: Octet rule", url: "https://en.wikipedia.org/wiki/Octet_rule" },
    {
      label: "Chemistry LibreTexts: 6.2 Ions and the Octet Rule",
      url: "https://chem.libretexts.org/Courses/Chabot_College/Introduction_to_General_Organic_and_Biochemistry/06%3A_Ionic_and_Molecular_Compounds/6.02%3A_Ions_and_the_Octet_Rule",
    },
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
  ],
  related: ["ionic-vs-covalent-bonds", "periodic-trends", "resonance-structures", "what-is-an-atom"],
};
