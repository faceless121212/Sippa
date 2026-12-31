import type { Guide } from "./types";

export const chemicalEquilibrium: Guide = {
  slug: "chemical-equilibrium",
  kind: "explainer",
  title: "Chemical Equilibrium Explained: K, ICE Tables and Le Chatelier's Principle",
  seoTitle: "Chemical Equilibrium: K, ICE Tables and Le Chatelier",
  description:
    "What chemical equilibrium really means, how to write and use K, a worked ICE table, Q vs K, Ka and pKa, and Le Chatelier's principle with real examples.",
  keyword: "chemical equilibrium",
  keywords: [
    "chemical equilibrium",
    "what is equilibrium in chemistry",
    "equilibrium constant",
    "ice table",
    "le chatelier's principle",
    "what is ka in chemistry",
    "what is pka in chemistry",
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  dek: "A reaction at equilibrium looks finished. It isn't. Both directions are still running, just at the same speed. Here's how to read that balance, and how to calculate it.",
  body: String.raw`
## The short answer

**Chemical equilibrium is the point in a reversible reaction where the forward and reverse reactions run at the same rate, so the amounts of reactants and products stop changing.**

Two things trip people up straight away:

- **The reaction hasn't stopped.** Molecules are still reacting in both directions. You just can't see any overall change.
- **Equilibrium doesn't mean equal amounts.** At equilibrium you might have 99% products and 1% reactants, or the other way round. Only the *rates* are equal.

## A picture that helps

Think of a busy escalator in a shopping centre with people going up one side and down the other. Early in the morning everyone's arriving, so the top floor fills up. Eventually the number going up each minute matches the number coming down. The crowd upstairs stops growing, even though both escalators are still packed.

That's equilibrium. The crowd sizes upstairs and downstairs don't have to be equal. They just stop changing.

A version you can see at home: seal a bottle of fizzy water. CO₂ escapes from the water into the gas above it while CO₂ from the gas dissolves back in. Once those rates match, the pressure in the bottle stays steady. Open the cap and you break the "closed system" condition, the CO₂ escapes for good, and the drink goes flat.

## Conditions for equilibrium

1. The reaction must be **reversible** (written with ⇌).
2. The system must be **closed**: nothing gets in or out.
3. Temperature must be **constant**.

Equilibrium can be reached from either direction. Start with only hydrogen and iodine, or with only hydrogen iodide, and at the same temperature you end up at the same balance point.

## The equilibrium constant, K

For a general reaction

\[ a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D} \]

the equilibrium constant is

\[ K_c = \frac{[\text{C}]^c [\text{D}]^d}{[\text{A}]^a [\text{B}]^b} \]

Products on top, reactants on the bottom, each concentration raised to the power of its coefficient. Square brackets mean concentration in mol/dm³ (M) *at equilibrium*.

A few rules that save marks:

- **Leave out pure solids and liquids.** Their "concentration" doesn't change, so they're not in the expression. Water as the solvent is left out too.
- **K depends only on temperature.** Changing concentrations or pressure shifts the position but leaves K alone. Changing temperature changes K itself.
- **What the size of K tells you:**
  - K much bigger than 1 (say 10⁵): mostly products at equilibrium.
  - K much smaller than 1 (say 10⁻⁵): mostly reactants.
  - K near 1: a real mix of both.

## Worked example: an ICE table

**Problem.** Hydrogen and iodine react to form hydrogen iodide:

\[ \text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g) \]

At a certain temperature, K = 49.0. You start with 1.00 M H₂ and 1.00 M I₂ and no HI. Find the equilibrium concentrations.

**Step 1: set up an ICE table** (Initial, Change, Equilibrium). Let x be the amount of H₂ that reacts. The coefficients tell you HI goes up by 2x.

| | H₂ | I₂ | 2HI |
|---|---|---|---|
| **Initial** | 1.00 | 1.00 | 0 |
| **Change** | −x | −x | +2x |
| **Equilibrium** | 1.00 − x | 1.00 − x | 2x |

**Step 2: write K and substitute.**

\[ 49.0 = \frac{(2x)^2}{(1.00 - x)(1.00 - x)} = \frac{(2x)^2}{(1.00 - x)^2} \]

**Step 3: solve.** Both sides are perfect squares, so take the square root:

\[ 7.00 = \frac{2x}{1.00 - x} \]

\[ 7.00 - 7.00x = 2x \quad\Rightarrow\quad 9.00x = 7.00 \quad\Rightarrow\quad x = 0.778 \]

**Step 4: the answers.**

- [H₂] = [I₂] = 1.00 − 0.778 = **0.222 M**
- [HI] = 2 × 0.778 = **1.56 M**

**Step 5: check.** \( (1.556)^2 / (0.222)^2 = 2.420 / 0.0494 = 49.0 \). It works. And it makes sense: K is well above 1, so products dominate.

Most problems won't give you a perfect square. Then you either solve a quadratic or, if K is tiny, use the shortcut in the Ka section below.

## Q vs K: which way will it go?

The **reaction quotient, Q**, uses the same expression as K but with the concentrations you have *right now*, not at equilibrium. Compare it with K:

- **Q < K:** too few products. The reaction moves **forward**.
- **Q > K:** too many products. The reaction moves **backward**.
- **Q = K:** already at equilibrium.

Using the same reaction (K = 49.0), suppose a flask contains 0.50 M HI, 0.10 M H₂ and 0.10 M I₂:

\[ Q = \frac{(0.50)^2}{(0.10)(0.10)} = 25 \]

Q is less than K, so more HI will form until Q climbs to 49.

## Le Chatelier's principle

**If you disturb a system at equilibrium, it shifts in the direction that partly undoes the disturbance.** "Partly" matters: it never cancels the change completely.

| Change | Shift | Why |
|---|---|---|
| Add a reactant | Forward | Uses up some of the added reactant |
| Remove a product | Forward | Replaces some of what was removed |
| Increase pressure (gases) | Towards fewer gas molecules | Fewer molecules means lower pressure |
| Raise temperature | Towards the endothermic side | Absorbs some of the added heat |
| Add a catalyst | No shift | Speeds both directions equally; equilibrium is just reached sooner |

**A classic demonstration:** nitrogen dioxide (brown) and dinitrogen tetroxide (colourless) sit in equilibrium, 2NO₂ ⇌ N₂O₄, and the forward reaction gives out heat. Dip a sealed tube in ice water and it fades to pale yellow as more N₂O₄ forms. Dip it in hot water and it turns dark brown as the equilibrium shifts back towards NO₂. Same tube, same atoms, different balance.

**Industrial example:** the **Haber process** makes ammonia, N₂ + 3H₂ ⇌ 2NH₃, which is exothermic and goes from 4 gas molecules to 2. High pressure pushes the yield up. Low temperature would too, but the reaction would be painfully slow, so plants compromise at around 400–450 °C with an iron catalyst.

## Ka and pKa: equilibrium for weak acids

When a weak acid dissolves, it sets up an equilibrium:

\[ \text{HA} \rightleftharpoons \text{H}^+ + \text{A}^- \qquad K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]} \]

**Ka is just K for an acid splitting up.** A bigger Ka means a stronger acid. Because Ka values are tiny and awkward, chemists use

\[ pK_a = -\log_{10} K_a \]

so a **smaller pKa means a stronger acid**. Acetic acid (vinegar) has Ka = 1.75 × 10⁻⁵, so pKa = 4.76.

**Worked example: pH of 0.10 M acetic acid.**

Let x = [H⁺] at equilibrium. Then [A⁻] = x and [HA] = 0.10 − x. Because Ka is small, x will be small compared with 0.10, so approximate 0.10 − x ≈ 0.10:

\[ 1.75 \times 10^{-5} = \frac{x^2}{0.10} \quad\Rightarrow\quad x = \sqrt{1.75 \times 10^{-6}} = 1.32 \times 10^{-3} \text{ M} \]

\[ \text{pH} = -\log_{10}(1.32 \times 10^{-3}) = 2.88 \]

**Check the shortcut:** x is 1.3% of 0.10, under the usual 5% limit, so the approximation is fine. Solving the full quadratic gives pH 2.88 as well.

Only about 1 in 76 acetic acid molecules has given up its proton. That's what "weak acid" means in numbers. For more on reading pH values, see [what is pH](/guides/what-is-ph). Mixtures of a weak acid and its conjugate base are [buffers](/guides/what-is-a-buffer-in-chemistry), and their pH depends directly on pKa.

## Three mistakes that cost marks

- **Putting solids, liquids or water in K.** Leave them out.
- **Forgetting the powers.** For 2HI, it's [HI]², not 2[HI].
- **Thinking a catalyst increases yield.** It doesn't change where equilibrium lies, only how fast you get there.

## A little history

In 1864 the Norwegian chemists **Cato Guldberg** and **Peter Waage** proposed the law of mass action, the idea behind the K expression. **Henry Le Chatelier** stated his principle in 1884, and **Fritz Haber** worked out how to make ammonia from nitrogen and hydrogen in 1909, with **Carl Bosch** scaling it up into an industrial process. If you'd like to argue about reversible reactions with someone who weighed everything, try [Antoine Lavoisier](/app/c/antoine-lavoisier) or browse the [Chemistry tutors](/app/explore?tag=Chemistry).

## Practise it with an AI tutor

> "Give me an equilibrium problem where I need an ICE table and a quadratic. Let me do each step and check it."

> "Describe a change to the Haber process and ask me which way the equilibrium shifts and why."

> "Give me the Ka of three acids and ask me to rank them by strength, then by pKa."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written after reading the top-ranking explanations (Britannica, Chemistry LibreTexts 8.2 and PASCO's equilibrium article) and checking them against OpenStax Chemistry 2e, chapter 13. Every number in the ICE table, Q comparison and Ka example was calculated and checked, including the full quadratic for acetic acid.",
  faq: [
    {
      q: "What is chemical equilibrium in simple words?",
      a: "It's when a reversible reaction is running forwards and backwards at the same speed, so the amounts of everything stay constant even though molecules are still reacting.",
    },
    {
      q: "Does equilibrium mean equal amounts of reactants and products?",
      a: "No. It means equal rates. At equilibrium you can have mostly products, mostly reactants, or a mix, depending on the value of K.",
    },
    {
      q: "How do you calculate chemical equilibrium?",
      a: "Write the K expression (products over reactants, each raised to its coefficient), set up an ICE table for the changes, substitute the equilibrium values into K and solve for the unknown.",
    },
    {
      q: "What does Le Chatelier's principle say?",
      a: "When a system at equilibrium is disturbed by a change in concentration, pressure or temperature, it shifts to partly counteract the change.",
    },
    {
      q: "What is Ka and pKa in chemistry?",
      a: "Ka is the equilibrium constant for a weak acid splitting into H⁺ and its conjugate base. pKa = −log₁₀(Ka). A larger Ka, or a smaller pKa, means a stronger acid.",
    },
    {
      q: "Does a catalyst change the equilibrium?",
      a: "No. A catalyst speeds up the forward and reverse reactions equally, so equilibrium is reached faster but its position and K stay the same.",
    },
  ],
  sources: [
    {
      label: "Britannica: Chemical equilibrium",
      url: "https://www.britannica.com/science/chemical-equilibrium",
    },
    {
      label: "Chemistry LibreTexts: 8.2 Chemical Equilibrium",
      url: "https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Chemistry_for_Allied_Health_(Soult)/08%3A_Properties_of_Solutions/8.02%3A_Chemical_Equilibrium",
    },
    {
      label: "PASCO: Chemical equilibrium explained",
      url: "https://www.pasco.com/resources/articles/chemical-equilibrium",
    },
    {
      label: "OpenStax Chemistry 2e (free textbook)",
      url: "https://openstax.org/details/books/chemistry-2e",
    },
  ],
  related: ["acids-and-bases", "what-is-a-buffer-in-chemistry", "what-is-ph", "what-is-stoichiometry"],
};
