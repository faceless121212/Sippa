import type { Guide } from "./types";

export const archimedesPrinciple: Guide = {
  slug: "archimedes-principle",
  kind: "explainer",
  title: "Archimedes' Principle Explained: Buoyancy, Formula and Examples",
  seoTitle: "Archimedes' Principle: Formula, Examples and Explanation",
  description:
    "Archimedes' principle explained: why things float, the buoyant force formula, a worked example, and the true story behind 'Eureka!'.",
  keyword: "archimedes principle",
  keywords: [
    "archimedes principle",
    "archimedes principle formula",
    "buoyant force",
    "buoyancy",
    "why do things float",
    "archimedes eureka",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Why does a steel ship float while a steel bolt sinks? A Greek mathematician worked out the answer more than 2,200 years ago, and it still explains every boat, balloon and iceberg.",
  body: String.raw`
## What is Archimedes' principle?

**Archimedes' principle** states that any object wholly or partly immersed in a fluid feels an upward **buoyant force** equal to the weight of the fluid it displaces.

Put a ball under water and it pushes some water out of the way. That water would have weighed something. The surrounding water pushes back up on the ball with exactly that much force. If the push is bigger than the ball's own weight, the ball rises; if it's smaller, the ball sinks.

## The intuition: why fluids push up

Pressure in a fluid increases with depth. The bottom of a submerged object is deeper than the top, so the water pushes harder on the bottom than on the top. The difference is a net upward force, and it works out to be exactly the weight of the displaced fluid.

You feel this every time you lift someone in a swimming pool. They seem much lighter, because the water is carrying most of their weight.

## The formula

The buoyant force is:

\[ F_B = \rho_{\text{fluid}}\, V_{\text{displaced}}\, g \]

where \(\rho_{\text{fluid}}\) is the density of the fluid (about \(1000\ \text{kg/m}^3\) for fresh water), \(V_{\text{displaced}}\) is the volume of fluid pushed aside, and \(g \approx 9.8\ \text{m/s}^2\).

Whether something floats depends on comparing densities:

- If the object is **denser** than the fluid, it sinks.
- If it's **less dense**, it floats, settling so that it displaces exactly its own weight of fluid.
- A floating object's submerged fraction equals the ratio of its density to the fluid's: \(\rho_{\text{object}} / \rho_{\text{fluid}}\).

## Worked example: a steel block in water

A steel block has a volume of \(0.002\ \text{m}^3\) (2 litres). Steel's density is about \(7850\ \text{kg/m}^3\).

1. **Weight of the block:** \(7850 \times 0.002 \times 9.8 \approx 153.9\ \text{N}\).
2. **Buoyant force when fully submerged:** \(1000 \times 0.002 \times 9.8 = 19.6\ \text{N}\).
3. **Does it sink?** Yes: 153.9 N down beats 19.6 N up.
4. **Apparent weight under water:** \(153.9 - 19.6 \approx 134.3\ \text{N}\). Hanging from a spring scale in water, the block reads about 13% lighter.

**Floating example:** a block of wood with density \(600\ \text{kg/m}^3\) floats with \(600/1000 = 60\%\) of its volume under water. Ice, at about \(917\ \text{kg/m}^3\), floats with roughly 92% submerged in fresh water and about 89% in seawater. That's where "the tip of the iceberg" comes from.

## So why does a steel ship float?

A ship isn't a solid block of steel. Its hull encloses a large volume of air, so the ship's **average** density, steel plus air, is less than water's. It sinks until it has displaced its own weight of water, then stops. Load cargo and it sits lower, displacing more. Overload it, or let water flood the hull, and its average density rises above water's: it sinks.

The same idea explains:

- **Submarines**, which flood or empty ballast tanks to change their average density.
- **Hot-air balloons**, which float in air because hot air is less dense than the cold air around it. Archimedes' principle works in any fluid, gases included.
- **Hydrometers**, which measure a liquid's density by how deep they float.

## Measuring density with Archimedes

Archimedes' principle gives a neat way to find the density of an irregular object, like a stone or a ring. Weigh it in air, then weigh it hanging fully submerged in water. The drop in weight equals the buoyant force, which equals the weight of water displaced. Since you know water's density, that tells you the object's volume, and density is mass divided by volume.

For example, if a ring weighs 0.193 N in air and 0.183 N in water, the buoyant force is 0.010 N, so the ring displaces water weighing 0.010 N, about 1.02 cm³. Its mass is about 19.7 g, giving a density of roughly 19.3 g/cm³: gold.

## Common mistakes

- **Using the object's density in the buoyancy formula.** \(F_B\) uses the density of the *fluid*, not the object.
- **Using the object's total volume when it's floating.** For a floating object, use only the submerged volume.
- **Thinking heavy things always sink.** Average density decides, not weight. A 100,000-tonne ship floats; a 1-gram pebble sinks.
- **Forgetting the fluid matters.** The same object floats higher in seawater (about \(1025\ \text{kg/m}^3\)) than in fresh water.

## The story of "Eureka!"

**Archimedes of Syracuse** (c. 287–212 BC) was a mathematician, engineer and inventor. The famous story, told by the Roman writer Vitruvius about two centuries later, is that King Hiero II asked him whether a new crown was pure gold or had been mixed with silver. Stepping into a bath, Archimedes noticed the water rise, realised he could measure the crown's volume by the water it displaced, and ran through the streets shouting "Eureka!" ("I have found it!").

Historians doubt the details. Measuring the overflow precisely enough would have been very hard, and Archimedes may instead have used a balance in water, which relies on the buoyancy principle directly. What is certain is that he set out the principle in his treatise *On Floating Bodies*, one of the founding works of physics.

In Sippa you can ask an AI portrayal of [Archimedes](/app/explore?tag=Physics) to explain buoyancy himself, or to set you his crown problem.

## Practise it with an AI tutor

> "Give me a buoyancy problem with an object that floats, and make me work out how much of it is submerged."
>
> "Explain why a ship floats but a steel bolt sinks, then ask me to explain it back."
>
> "Check my answer: a 0.5 m³ log of density 700 kg/m³. I said 0.35 m³ is under water."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the fluid mechanics chapter of OpenStax University Physics, Volume 1, and standard histories of Archimedes. Densities are typical textbook values, and all worked-example numbers were checked by calculation.",
  faq: [
    {
      q: "What is Archimedes' principle in simple words?",
      a: "An object in a fluid is pushed upwards by a force equal to the weight of the fluid it pushes aside.",
    },
    {
      q: "What is the formula for buoyant force?",
      a: "F = ρ V g: the fluid's density times the displaced volume times gravitational acceleration.",
    },
    {
      q: "Why does a ship float if steel is heavier than water?",
      a: "Its hull encloses air, so the ship's average density is less than water's. It sinks until it has displaced its own weight of water.",
    },
    {
      q: "Does Archimedes' principle apply to air?",
      a: "Yes. It applies to any fluid, which is why helium and hot-air balloons float.",
    },
    {
      q: "Did Archimedes really shout 'Eureka' in the bath?",
      a: "The story comes from Vitruvius, writing about 200 years later, and is probably embellished. The principle itself is in Archimedes' own work, On Floating Bodies.",
    },
    {
      q: "Why do objects float better in salt water?",
      a: "Salt water is denser than fresh water, so the same displaced volume weighs more and gives a bigger buoyant force.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics, Volume 1: Fluid Mechanics",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    {
      label: "Archimedes' principle (Britannica)",
      url: "https://www.britannica.com/science/Archimedes-principle",
    },
    { label: "Archimedes (Britannica)", url: "https://www.britannica.com/biography/Archimedes" },
  ],
  related: ["physics-formulas", "famous-mathematicians", "how-to-study-physics"],
};
