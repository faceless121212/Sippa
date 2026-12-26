import type { Guide } from "./types";

export const whatIsThermodynamics: Guide = {
  slug: "what-is-thermodynamics",
  kind: "explainer",
  title: "What Is Thermodynamics? The Four Laws, Explained Simply",
  seoTitle: "Thermodynamics Explained: The 4 Laws in Plain English",
  description:
    "Thermodynamics explained simply: heat, work and energy, the zeroth, first, second and third laws, entropy, engine efficiency and a worked example.",
  keyword: "thermodynamics",
  keywords: [
    "thermodynamics",
    "what is thermodynamics",
    "laws of thermodynamics",
    "first law of thermodynamics",
    "second law of thermodynamics",
    "entropy",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Why does coffee cool down but never heat itself back up? Why can't an engine be 100% efficient? Thermodynamics answers both with four short laws.",
  body: String.raw`
## What is thermodynamics?

**Thermodynamics is the branch of physics that studies heat, work, temperature and energy, and the rules for how energy moves and changes form.**

It began in the 1800s as the science of steam engines, but its laws apply everywhere: fridges, car engines, power stations, chemical reactions, living cells and even stars and black holes. It's built on four laws, numbered zero to three.

## The intuition: heat flows downhill

Leave a hot mug of coffee on the table and it cools until it matches the room. You never see the opposite: a lukewarm mug spontaneously getting hotter while the room gets colder. Energy would be conserved either way, so something else must decide which direction things go.

That "something else" is the heart of thermodynamics. Energy is never created or destroyed, but it naturally spreads out. Heat flows from hot to cold, a dropped egg doesn't reassemble, and perfume spreads through a room but never gathers back into the bottle.

## The four laws

**Zeroth law: temperature is well-defined.** If object A is in thermal equilibrium with B, and B with C, then A and C are in equilibrium too. That's what lets a thermometer work. (It got the number "zero" because it was named after the other three, but it is more basic.)

**First law: energy is conserved.** The change in a system's internal energy equals the heat added to it minus the work it does:

\[ \Delta U = Q - W \]

You can't get more energy out of an engine than you put in. A machine that runs forever on nothing is impossible. (Some books write \(\Delta U = Q + W\), with \(W\) as the work done *on* the system. Check which convention your course uses.)

**Second law: entropy increases.** In an isolated system, **entropy**, a measure of how spread out energy is, never decreases. One consequence: heat flows on its own only from hot to cold. Another: no heat engine can turn all of its heat into work. Some must always be dumped into a colder place.

**Third law: absolute zero is unreachable.** As temperature approaches absolute zero (0 K, or −273.15 °C), entropy approaches a minimum, and you can't reach 0 K in a finite number of steps.

A memorable joke version: you can't win (first law), you can't break even (second law), and you can't get out of the game (third law).

## Heat engines and efficiency

A heat engine takes heat from a hot source, turns some into work, and dumps the rest into a cold sink. Sadi Carnot showed in 1824 that the best possible efficiency depends only on the two temperatures, in kelvin:

\[ \eta_{\max} = 1 - \frac{T_c}{T_h} \]

Real engines always do worse than this limit because of friction and other losses.

## Worked examples

**First law.** A gas absorbs 500 J of heat and does 200 J of work pushing a piston. What happens to its internal energy?

1. \(Q = +500\ \text{J}\) (heat in), \(W = +200\ \text{J}\) (work done by the gas).
2. \(\Delta U = 500 - 200 = 300\ \text{J}\).
3. The gas's internal energy rises by 300 J, so it gets hotter.

**Carnot limit.** An engine runs between a hot reservoir at 500 K and a cold one at 300 K.

1. \(\eta_{\max} = 1 - \dfrac{300}{500} = 1 - 0.6 = 0.4\).
2. At most 40% of the heat can become work, however well the engine is built. The other 60% at least must flow to the cold side.

**Heating water.** Warming 2 kg of water by 30 °C uses \(Q = mc\Delta T = 2 \times 4186 \times 30 = 251{,}160\ \text{J}\), about 251 kJ, using water's specific heat of roughly 4,186 J/kg·K.

## Common mistakes

- **Using Celsius in efficiency formulas.** Carnot's formula needs kelvin. With Celsius, 500 °C and 300 °C would wrongly give 1 − 300/500 = 40%; in kelvin it's 1 − 573/773 ≈ 26%.
- **Mixing up heat and temperature.** Temperature measures how hot something is; heat is energy *transferred* because of a temperature difference. A bath at 40 °C holds far more thermal energy than a spark at 1,000 °C.
- **Sign conventions.** Decide whether \(W\) means work done *by* or *on* the system before plugging in numbers.
- **"Entropy always increases."** Only for an *isolated* system. A fridge lowers the entropy inside it by raising the entropy of your kitchen even more.

## A short history

Sadi Carnot analysed ideal engines in 1824. James Joule's experiments in the 1840s showed heat is a form of energy. Rudolf Clausius and Lord Kelvin stated the first and second laws around 1850, and Clausius coined the word "entropy" in 1865. Ludwig Boltzmann later explained entropy statistically, as the number of ways atoms can be arranged. Max Planck's work on heat radiation in 1900 sparked [quantum physics](/guides/quantum-physics-for-beginners). You can talk it through with Planck among the [Physics tutors](/app/explore?tag=Physics); Robert Boyle, whose gas law underpins much of this, is among the [Chemistry tutors](/app/explore?tag=Chemistry).

## Practise it with an AI tutor

> "Explain entropy using a messy bedroom and a deck of cards, then check my understanding with two questions."
>
> "Give me five first-law problems with mixed sign conventions. Mark my answers and explain any sign errors."
>
> "Why can't a power station be 100% efficient? Ask me questions until I can explain it myself."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from OpenStax University Physics Vol. 2 (thermodynamics chapters) and Britannica. All worked-example numbers were checked with Python; the specific heat of water is a standard approximate value.",
  faq: [
    {
      q: "What is thermodynamics in simple terms?",
      a: "It's the study of heat, work and energy: how energy moves between objects and changes form, and which processes can happen on their own.",
    },
    {
      q: "What are the 4 laws of thermodynamics?",
      a: "Zeroth: objects in equilibrium with a third are in equilibrium with each other. First: energy is conserved. Second: entropy of an isolated system increases. Third: you can't reach absolute zero.",
    },
    {
      q: "What is the first law of thermodynamics?",
      a: "Energy is conserved: ΔU = Q − W, where ΔU is the change in internal energy, Q is heat added and W is work done by the system.",
    },
    {
      q: "What is entropy in simple words?",
      a: "Entropy measures how spread out or disordered energy is. Left alone, isolated systems move toward higher entropy.",
    },
    {
      q: "Why can't an engine be 100% efficient?",
      a: "The second law says some heat must always flow to a colder place. The Carnot limit 1 − Tc/Th sets the maximum, and it's always below 100%.",
    },
    {
      q: "Is thermodynamics hard?",
      a: "The laws are simple to state, but applying them takes care with signs and units. Practising worked problems makes it much easier.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 2: Thermodynamics",
      url: "https://openstax.org/details/books/university-physics-volume-2",
    },
    {
      label: "Britannica: Thermodynamics",
      url: "https://www.britannica.com/science/thermodynamics",
    },
    {
      label: "Khan Academy: Thermodynamics",
      url: "https://www.khanacademy.org/science/physics/thermodynamics",
    },
  ],
  related: ["what-is-energy", "physics-formulas", "is-physics-hard"],
};
