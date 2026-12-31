import type { Guide } from "./types";

export const kineticMolecularTheory: Guide = {
  slug: "kinetic-molecular-theory",
  kind: "explainer",
  title: "Kinetic Molecular Theory: The 5 Postulates and How They Explain the Gas Laws",
  seoTitle: "Kinetic Molecular Theory: 5 Postulates Explained Simply",
  description:
    "Kinetic molecular theory in plain English: the five postulates, how they explain Boyle's and Charles's laws, molecular speeds with worked numbers, real gases.",
  keyword: "kinetic molecular theory",
  keywords: [
    "kinetic molecular theory",
    "what is kmt in chemistry",
    "kinetic molecular theory postulates",
    "kinetic theory of gases",
    "root mean square speed",
    "graham's law",
  ],
  published: "2026-12-31",
  updated: "2026-12-31",
  dek: "The air around you is a crowd of molecules moving at the speed of a jet airliner, striking every square centimetre of your skin about 10²³ times a second. Kinetic molecular theory turns that picture into the gas laws.",
  body: String.raw`
## The short answer

**Kinetic molecular theory (KMT) is a model that explains how gases behave by treating them as huge numbers of tiny particles in constant, random motion.** Pressure is those particles hitting the walls. Temperature is how fast they're moving, on average. Almost everything else about gases follows from that.

"Kinetic" means "to do with motion", which is the whole idea: gas particles never sit still.

## The five postulates

Textbooks word them slightly differently, but they all say the same five things:

1. **Gases are made of particles in constant, random, straight-line motion.** They only change direction when they hit something.
2. **The particles are tiny compared with the space between them.** A gas is mostly empty space.
3. **Pressure comes from particles colliding with the container walls.**
4. **The particles don't attract or repel each other, and their collisions are perfectly elastic.** No energy is lost overall when they bounce.
5. **The average kinetic energy of the particles is proportional to the absolute temperature (in kelvin).** Double the kelvin temperature and you double the average kinetic energy.

A gas that follows these rules exactly is called an **ideal gas**. No real gas is perfectly ideal, but most come close at everyday temperatures and pressures.

## A picture to keep in your head

Imagine a tray with a handful of ball bearings on it, sitting on a vibrating motor. Switch the motor on and the balls rattle around, bouncing off each other and the sides in straight lines. Turn the motor up and they move faster and hit the sides harder. That's a gas being heated.

Now compare a rubber ball dropped on the floor. Each bounce is a little lower than the last because some energy turns into heat and sound. That's an **inelastic** collision. KMT says gas collisions aren't like that on average: a gas left in a sealed, insulated box doesn't "run down" and settle on the bottom.

## Why each postulate matters

Each assumption explains something you can see:

- **Gases are compressible** (postulate 2). You can squeeze a bike pump because there's so much empty space between molecules. You can't do the same with water.
- **Gases fill their container** (postulate 1). Nothing holds the particles together, so they spread into every corner.
- **Gases mix completely** (postulates 1 and 2). Spray perfume in one corner of a room and eventually it's everywhere.
- **Pressure doesn't fade** (postulate 4). A sealed balloon stays inflated because collisions don't drain energy.

## How KMT explains the gas laws

This is where KMT earns its place. The gas laws were found by experiment first; KMT explains *why* they work.

**Boyle's law (P ∝ 1/V at constant T).** Squash a gas into half the volume at the same temperature. The particles move at the same speed, but they have half as far to travel between walls, so each one hits a wall twice as often. Twice the collisions means twice the pressure.

**Charles's law (V ∝ T at constant P).** Heat a gas in a container that can expand, like a balloon. The particles speed up and hit the walls harder. The balloon stretches until the bigger volume brings the collision rate back down to match the outside pressure. That's why a balloon taken outside on a freezing day shrinks a little.

**Gay-Lussac's (or Amontons's) law (P ∝ T at constant V).** In a rigid container, faster particles hit the walls harder *and* more often, so pressure rises with temperature. It's why aerosol cans warn you never to heat them.

**Avogadro's law (V ∝ n at constant P and T).** More particles means more collisions, so to keep the pressure the same the volume must grow in proportion.

**Dalton's law of partial pressures.** Because particles barely interact, each gas in a mixture hits the walls as if the others weren't there. Total pressure is just the sum of each gas's pressure.

## Worked numbers: how fast are gas molecules?

KMT gives a formula for the **root-mean-square (rms) speed** of gas particles:

\[ u_{\text{rms}} = \sqrt{\frac{3RT}{M}} \]

where R = 8.314 J/(mol·K), T is the temperature in kelvin, and M is the molar mass **in kg/mol** (not g/mol, which is the most common slip).

**Example: oxygen at 300 K (about 27 °C).** M = 32.0 g/mol = 0.0320 kg/mol.

\[ u_{\text{rms}} = \sqrt{\frac{3 \times 8.314 \times 300}{0.0320}} = \sqrt{233\,800} \approx 484 \text{ m/s} \]

That's about 1,700 km/h, faster than a passenger jet. Nitrogen at room temperature (298 K) comes out at about 515 m/s. Hydrogen, much lighter, averages about 1,920 m/s.

Two things fall straight out of the formula:

- **Lighter molecules move faster** at the same temperature, because speed depends on \( 1/\sqrt{M} \).
- **Heating speeds them up, but not in proportion.** Doubling the kelvin temperature doubles the kinetic energy, so the speed only goes up by \( \sqrt{2} \approx 1.41 \).

Not every molecule moves at the rms speed. Some are slow, some are very fast, and the spread follows the **Maxwell–Boltzmann distribution**, a lopsided hump that flattens and shifts to higher speeds as the gas heats up.

### Graham's law of effusion

Because lighter gases move faster, they also leak through tiny holes faster. The ratio of rates is

\[ \frac{\text{rate}_1}{\text{rate}_2} = \sqrt{\frac{M_2}{M_1}} \]

Hydrogen (M ≈ 2) versus oxygen (M = 32): \( \sqrt{32/2} = 4 \). Hydrogen escapes four times as fast. Helium balloons go flat overnight for the same reason: helium atoms are light enough to sneak through the rubber far faster than air leaks in.

## If they're so fast, why does a smell take time to cross a room?

Good question, and the top explanations usually skip it. Each molecule is fast, but it travels only a tiny distance (tens of nanometres in air at room conditions) before hitting another molecule and bouncing off in a new direction. It ends up on a random zig-zag path, so the smell spreads by slow **diffusion** even though each molecule moves at hundreds of metres per second. A draught or a fan carries it much faster than the molecules could on their own.

## When real gases break the rules

KMT's assumptions fail when particles are pushed close together or slowed down:

- **High pressure:** the particles' own volume is no longer negligible compared with the space around them.
- **Low temperature:** particles move slowly enough that attractions between them start to matter. Push it far enough and the gas condenses into a liquid, which an ideal gas never would.

Gases with strong attractions (water vapour, ammonia) deviate more than small, non-polar ones like helium and nitrogen. The **van der Waals equation** corrects the ideal gas law for both effects.

## Three mistakes that cost marks

- **Using °C instead of kelvin.** At 0 °C a gas still has plenty of kinetic energy. Add 273 every time.
- **Saying particles "slow down when they hit the wall".** In an elastic collision they bounce off with the same speed in a new direction.
- **Thinking heavier gases have more kinetic energy at the same temperature.** They don't. All gases at the same temperature have the same average kinetic energy; heavier ones just move more slowly.

## A little history

**Daniel Bernoulli** sketched the idea that gas pressure comes from moving particles in his *Hydrodynamica* (1738), more than a century before most chemists accepted atoms. **James Clerk Maxwell** worked out the distribution of molecular speeds in 1860, and **Ludwig Boltzmann** extended it in the 1870s. **Robert Boyle**'s pressure–volume law (1662) and **Amedeo Avogadro**'s hypothesis about equal volumes (1811) were the experimental facts the theory had to explain. You can ask [Maxwell](/app/c/james-clerk-maxwell), [Boyle](/app/c/robert-boyle) or [Avogadro](/app/c/amedeo-avogadro) about their part of the story. For the size of a mole of particles, see [Avogadro's number](/guides/avogadros-number).

## Practise it with an AI tutor

> "Describe a change to a gas (heating, compressing, adding more) and ask me to explain the effect using kinetic molecular theory, collision by collision."

> "Give me a gas and a temperature and let me calculate its rms speed. Check my units."

> "Ask me which of the five postulates fails for a real gas at high pressure, and why."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written after reading the top-ranking explanations (OpenStax Chemistry 2e section 9.5, Chemistry LibreTexts 13.1 and Purdue's general chemistry review) and checking each against the others. The rms speeds and Graham's law ratio were calculated and checked numerically.",
  faq: [
    {
      q: "What is the kinetic molecular theory in simple terms?",
      a: "It's a model that says a gas is made of tiny particles moving randomly and quickly. Pressure is their collisions with the walls, and temperature is a measure of their average kinetic energy.",
    },
    {
      q: "What are the 5 postulates of kinetic molecular theory?",
      a: "Gas particles move constantly and randomly in straight lines; they're tiny compared with the gaps between them; pressure comes from wall collisions; they don't attract or repel and collide elastically; and their average kinetic energy is proportional to kelvin temperature.",
    },
    {
      q: "How does kinetic molecular theory explain Boyle's law?",
      a: "If you halve the volume at constant temperature, particles keep the same speed but reach the walls twice as often, so the pressure doubles.",
    },
    {
      q: "What does KMT stand for in chemistry?",
      a: "Kinetic molecular theory, the particle model used to explain the behaviour of gases and the gas laws.",
    },
    {
      q: "Do heavier gas molecules have more energy?",
      a: "No. At the same temperature all gases have the same average kinetic energy. Heavier molecules simply move more slowly.",
    },
    {
      q: "When does kinetic molecular theory not work?",
      a: "At high pressure, where the particles' own volume matters, and at low temperature, where attractions between particles become significant. Real gases deviate from ideal behaviour in those conditions.",
    },
  ],
  sources: [
    {
      label: "OpenStax Chemistry 2e: 9.5 The Kinetic-Molecular Theory",
      url: "https://openstax.org/books/chemistry-2e/pages/9-5-the-kinetic-molecular-theory",
    },
    {
      label: "Chemistry LibreTexts: 13.1 Kinetic Molecular Theory",
      url: "https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_(CK-12)/13%3A_States_of_Matter/13.01%3A_Kinetic_Molecular_Theory",
    },
    {
      label: "Purdue: The Kinetic Molecular Theory",
      url: "https://chemed.chem.purdue.edu/genchem/topicreview/bp/ch4/kinetic4.html",
    },
    {
      label: "Wikipedia: Kinetic theory of gases",
      url: "https://en.wikipedia.org/wiki/Kinetic_theory_of_gases",
    },
  ],
  related: ["avogadros-number", "what-is-thermodynamics", "what-is-energy", "chemical-equilibrium"],
};
