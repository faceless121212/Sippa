import type { Guide } from "./types";

export const acidsAndBases: Guide = {
  slug: "acids-and-bases",
  kind: "explainer",
  title: "What Is a Base in Chemistry? Acids, Bases and Neutralisation Explained",
  seoTitle: "What Is a Base in Chemistry? Definition and Examples",
  description:
    "A base is a substance that accepts H⁺ ions or makes OH⁻ in water. See the three definitions, strong vs weak bases, everyday examples and a worked titration.",
  keyword: "what is a base in chemistry",
  keywords: [
    "what is a base in chemistry",
    "acids and bases",
    "examples of bases",
    "base vs alkali",
    "strong vs weak base",
    "bronsted lowry base",
    "neutralisation reaction",
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  dek: "Soap, toothpaste, baking soda and drain cleaner have one thing in common: they all mop up acid. Here's what makes something a base, and how to spot one from its formula.",
  body: String.raw`
## The short answer

**A base is a substance that neutralises an acid.** In water, most bases either release hydroxide ions (OH⁻) or grab hydrogen ions (H⁺) from water molecules. Either way, the result is the same: fewer H⁺ ions floating about, so the pH goes up.

Sodium hydroxide (NaOH) does it the first way. Ammonia (NH₃) does it the second way. Both turn red litmus paper blue, and both will cancel out hydrochloric acid if you add the right amount.

## What a base feels like (and why you shouldn't check)

If you've ever got soapy water on your fingers and felt it go slippery, you've met a base. That slippery feel isn't the base being smooth. It's the base reacting with the oils and proteins in your skin, turning a thin layer of them into soap. Strong bases like the sodium hydroxide in oven cleaner do this fast enough to cause serious burns, which is why the bottle carries a corrosive warning. Concentrated alkalis are at least as dangerous as concentrated acids, and people tend to forget that.

Textbooks list "bitter taste" as a property of bases. Treat that as history, not a test. Nobody in a lab tastes anything.

The safe ways to identify a base:

- **Litmus:** red litmus turns blue.
- **Universal indicator:** turns blue or purple, pH above 7.
- **Reaction with an acid:** the mixture warms up and the pH moves towards 7.
- **Phenolphthalein:** colourless in acid, bright pink in base. This is the indicator you'll meet in titrations.

## Three definitions, from narrow to wide

Chemists have defined bases three ways over the last 140 years. Each one includes everything the previous one did, plus more.

| Definition | A base is… | Example that fits | Example it misses |
|---|---|---|---|
| **Arrhenius** (1884) | something that makes OH⁻ in water | NaOH → Na⁺ + OH⁻ | NH₃, which has no OH in its formula |
| **Brønsted–Lowry** (1923) | a proton (H⁺) acceptor | NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ | BF₃, which takes no proton |
| **Lewis** (1923) | an electron-pair donor | NH₃ giving its lone pair to BF₃ | (covers almost everything) |

For school and most exams, the **Brønsted–Lowry** definition does the heavy lifting. A base is anything that can accept an H⁺. Once you see it that way, ammonia stops being a puzzle: its nitrogen has a spare lone pair, so it catches an H⁺ from water and leaves an OH⁻ behind. The OH⁻ was never in the ammonia. It came from the water.

### Conjugate pairs

Every Brønsted–Lowry reaction has two pairs that differ by one H⁺:

\[ \text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^- \]

- NH₃ (base) and NH₄⁺ (its **conjugate acid**)
- H₂O (acting as an acid here) and OH⁻ (its **conjugate base**)

Water can play either role, which is why it's called **amphoteric**. With HCl it acts as a base; with NH₃ it acts as an acid.

## Base vs alkali

These words get used as if they mean the same thing. They don't quite.

**All alkalis are bases, but only soluble bases are alkalis.** Copper(II) oxide neutralises acid, so it's a base, but it won't dissolve in water, so it isn't an alkali. Sodium hydroxide neutralises acid *and* dissolves, so it's both.

Common bases come in three families:

- **Metal hydroxides:** NaOH, KOH, Ca(OH)₂ (slaked lime, used on fields and in mortar)
- **Metal oxides:** CaO (quicklime), CuO, MgO
- **Metal carbonates and hydrogencarbonates:** CaCO₃ (chalk, limestone), NaHCO₃ (baking soda). These also fizz with acid, releasing CO₂.

Plus ammonia and the amines, which are bases thanks to that nitrogen lone pair.

## Strong vs weak (not the same as concentrated vs dilute)

This is the single most common mix-up in acid–base chemistry.

- **Strong** and **weak** describe *how completely* the base reacts with water.
- **Concentrated** and **dilute** describe *how much* of it is dissolved.

Sodium hydroxide is strong: every formula unit splits into Na⁺ and OH⁻. Ammonia is weak: in a 0.10 M solution, only about 1.3% of the NH₃ molecules have picked up a proton at any moment. You can have a dilute solution of a strong base (0.001 M NaOH) or a concentrated solution of a weak one (household ammonia, roughly 1–3 M depending on the brand). The strong-but-dilute one can easily have a lower pH than the weak-but-concentrated one.

The strong bases you need to know are the **group 1 hydroxides** (LiOH, NaOH, KOH) and the heavier **group 2 hydroxides** (Ca(OH)₂, Sr(OH)₂, Ba(OH)₂). Ca(OH)₂ is strong but not very soluble, so its solution (limewater) is never very concentrated.

## Neutralisation, with a worked titration

When an acid and a base react, the H⁺ and OH⁻ combine to make water, and the leftover ions form a salt:

\[ \text{HCl} + \text{NaOH} \rightarrow \text{NaCl} + \text{H}_2\text{O} \]

Strip out the spectator ions (Na⁺ and Cl⁻) and every strong acid–strong base neutralisation is the same reaction underneath:

\[ \text{H}^+ + \text{OH}^- \rightarrow \text{H}_2\text{O} \]

**Problem.** 25.0 cm³ of 0.100 mol/dm³ NaOH is placed in a flask with a few drops of phenolphthalein. Hydrochloric acid of concentration 0.125 mol/dm³ is added from a burette until the pink colour just disappears. What volume of acid was needed?

**Step 1: moles of base.** Convert cm³ to dm³ first.

\[ n(\text{NaOH}) = 0.0250 \text{ dm}^3 \times 0.100 \text{ mol/dm}^3 = 0.00250 \text{ mol} \]

**Step 2: use the ratio.** The equation is 1 : 1, so the acid needed is also 0.00250 mol.

**Step 3: volume of acid.**

\[ V(\text{HCl}) = \frac{0.00250 \text{ mol}}{0.125 \text{ mol/dm}^3} = 0.0200 \text{ dm}^3 = 20.0 \text{ cm}^3 \]

Check the answer makes sense: the acid is a bit more concentrated than the base, so you need a bit less of it. 20.0 cm³ is less than 25.0 cm³. Good.

If the acid were sulfuric acid (H₂SO₄), the ratio would be 1 acid : 2 NaOH, because each H₂SO₄ releases two H⁺. Forgetting that factor of two is the classic titration mistake. The [stoichiometry guide](/guides/what-is-stoichiometry) goes through mole ratios in more detail.

## Where you meet bases every day

- **Antacid tablets** contain calcium carbonate or magnesium hydroxide, which neutralise excess stomach acid.
- **Toothpaste** is mildly basic and helps neutralise the acid that mouth bacteria make from sugar.
- **Baking soda** (NaHCO₃) reacts with acidic ingredients like buttermilk or lemon juice, and the CO₂ it releases makes cakes rise.
- **Farmers spread lime** (CaO or Ca(OH)₂) on acidic soil so crops grow better.
- **Drain and oven cleaners** use NaOH because it breaks down fats and grease.
- **Soap** is made by boiling fats with sodium or potassium hydroxide, and the finished bar is still mildly basic. That's the same reaction that makes a strong base feel slippery on your skin.

## How to spot a base from a formula

On a test, run through this list:

1. **Metal + OH** (NaOH, Ca(OH)₂)? Base, and likely strong if the metal is in group 1 or is Ca, Sr or Ba.
2. **Metal oxide** (CaO, MgO, CuO)? Base.
3. **Carbonate or hydrogencarbonate** (CO₃²⁻, HCO₃⁻)? Base, and it'll fizz with acid.
4. **Ammonia or an amine** (NH₃, CH₃NH₂)? Weak base.
5. **Negative ion of a weak acid** (CH₃COO⁻, F⁻)? Weak base, because it can take back an H⁺.
6. **Starts with H and isn't water or a hydrocarbon** (HCl, HNO₃, H₂SO₄)? Probably an acid, not a base.

## Three mistakes that cost marks

- **Saying ammonia contains OH⁻.** It doesn't. It makes OH⁻ by taking H⁺ from water.
- **Calling a dilute strong base "weak".** Strength is about how fully it reacts, not how much is there.
- **Assuming every OH in a formula makes a base.** Ethanol (C₂H₅OH) and methanol have an OH group but are not bases. The OH is bonded covalently to carbon and doesn't come off as a hydroxide ion.

For the numbers side of all this (calculating pH from [H⁺] or [OH⁻]), see [what is pH](/guides/what-is-ph). For mixtures of a weak acid and its conjugate base that hold pH steady, see [buffers](/guides/what-is-a-buffer-in-chemistry).

## A little history

For a long time chemists defined acids and bases by what they did rather than what they were. **Antoine Lavoisier** thought all acids contained oxygen (the name *oxygène* means "acid-former"), and **Humphry Davy** showed in 1810 that hydrochloric acid has no oxygen in it at all. **Svante Arrhenius** proposed the hydroxide-ion definition of a base in 1884. In 1923 **Johannes Brønsted** and **Thomas Lowry** independently proposed the proton-transfer picture, and in the same year **Gilbert N. Lewis** went wider still with electron pairs. You can ask [Lavoisier](/app/c/antoine-lavoisier) or [Davy](/app/c/humphry-davy) about the acid debate they were part of.

## Practise it with an AI tutor

> "Give me ten formulas and make me sort them into strong acid, weak acid, strong base and weak base. Tell me why for any I get wrong."

> "Set me a titration problem with sulfuric acid and sodium hydroxide, so I have to remember the 1 : 2 ratio. Check each step."

> "Explain why ammonia is a base when it has no OH in its formula, then ask me to explain it back."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written after reading the top-ranking explanations (Britannica, Science Learning Hub, BBC Bitesize) and checking definitions against OpenStax Chemistry 2e, chapter 14. The titration and the ammonia percentage (Kb = 1.8 × 10⁻⁵ at 25 °C) were calculated and checked numerically.",
  faq: [
    {
      q: "What is a base in chemistry in simple terms?",
      a: "A substance that neutralises acids. In water it either releases hydroxide ions (OH⁻) or takes hydrogen ions (H⁺) from water, which raises the pH above 7.",
    },
    {
      q: "What are 5 examples of bases?",
      a: "Sodium hydroxide (oven cleaner), calcium hydroxide (slaked lime), ammonia (household cleaners), sodium hydrogencarbonate (baking soda) and magnesium hydroxide (antacids).",
    },
    {
      q: "How do you identify a base?",
      a: "It turns red litmus blue and universal indicator blue or purple, turns phenolphthalein pink, and neutralises an acid. From a formula, look for a metal hydroxide, metal oxide, carbonate, ammonia or an amine.",
    },
    {
      q: "What is the difference between a base and an alkali?",
      a: "An alkali is a base that dissolves in water. All alkalis are bases, but insoluble bases such as copper(II) oxide are not alkalis.",
    },
    {
      q: "What defines an acid or a base?",
      a: "In the Brønsted–Lowry definition, an acid donates a proton (H⁺) and a base accepts one. The older Arrhenius definition says acids make H⁺ in water and bases make OH⁻.",
    },
    {
      q: "Is a strong base the same as a concentrated base?",
      a: "No. Strong means it reacts completely with water to give OH⁻. Concentrated means a lot of it is dissolved. You can have a dilute strong base or a concentrated weak one.",
    },
  ],
  sources: [
    {
      label: "Britannica: Base (chemical compound)",
      url: "https://www.britannica.com/science/base-chemical-compound",
    },
    {
      label: "Science Learning Hub: Acids and bases introduction",
      url: "https://www.sciencelearn.org.nz/resources/3019-acids-and-bases-introduction",
    },
    {
      label: "BBC Bitesize: Bases and alkalis",
      url: "https://www.bbc.co.uk/bitesize/guides/zyn3b9q/revision/2",
    },
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
  ],
  related: ["what-is-ph", "what-is-a-buffer-in-chemistry", "chemical-equilibrium", "what-is-stoichiometry"],
};
