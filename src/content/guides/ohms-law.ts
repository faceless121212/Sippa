import type { Guide } from "./types";

export const ohmsLaw: Guide = {
  slug: "ohms-law",
  kind: "explainer",
  title: "Ohm's Law Explained: V = IR With Worked Examples",
  seoTitle: "Ohm's Law Explained: Formula, Triangle and Examples",
  description:
    "Ohm's law explained simply: what V = IR means, the Ohm's law triangle, power, series circuits, worked examples and the mistakes students make most.",
  keyword: "ohm's law",
  keywords: ["ohm's law", "ohms law formula", "v = ir", "ohm's law triangle", "voltage current resistance"],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Voltage, current and resistance are tied together by one short equation. Learn what it means, how to use it in circuits, and where it stops working.",
  body: String.raw`
## What is Ohm's law?

Every circuit you've built in a lab, every phone charger and every light switch obeys one simple rule, at least approximately. It links the three numbers that describe a circuit.

**Ohm's law says that the current through a conductor is proportional to the voltage across it: voltage equals current times resistance.**

\[ V = IR \]

- \(V\) is the voltage (potential difference), measured in volts (V).
- \(I\) is the current, measured in amperes (A).
- \(R\) is the resistance, measured in ohms (Ω).

Double the voltage across a resistor and the current doubles. Double the resistance at the same voltage and the current halves.

## The intuition: water in a pipe

The classic picture is water flowing through a pipe.

- **Voltage** is like water pressure: the push that drives the flow.
- **Current** is like the flow rate: how much water passes a point each second.
- **Resistance** is like a narrow section of pipe that makes flow harder.

More pressure gives more flow. A narrower pipe gives less flow for the same pressure. Ohm's law is the precise version of that intuition. The analogy breaks down in places (electrons don't "leak" when a wire is cut), but it's a good starting point.

## The formula and its three forms

You can rearrange \(V = IR\) to find whichever quantity is missing:

\[ I = \frac{V}{R} \qquad R = \frac{V}{I} \]

Many students remember these with the **Ohm's law triangle**: V on top, I and R side by side underneath. Cover the quantity you want and the triangle shows the formula: cover V and you see I × R; cover I and you see V over R.

Ohm's law pairs naturally with the formula for electrical power:

\[ P = VI = I^2R = \frac{V^2}{R} \]

Power is measured in watts (W). The last two forms come from substituting Ohm's law into \(P = VI\).

## Worked example 1: a single resistor

A 9 V battery is connected across a 450 Ω resistor. What current flows, and how much power does the resistor dissipate?

1. Write the law for current: \(I = \dfrac{V}{R}\).
2. Substitute: \(I = \dfrac{9}{450} = 0.02\ \text{A}\), which is 20 mA.
3. Power: \(P = VI = 9 \times 0.02 = 0.18\ \text{W}\).

A common quarter-watt resistor (0.25 W rating) would handle this safely.

## Worked example 2: resistors in series

A 12 V supply drives a 100 Ω resistor and a 200 Ω resistor connected in series. What is the current, and what is the voltage across the 200 Ω resistor?

1. In series, resistances add: \(R_{total} = 100 + 200 = 300\ \Omega\).
2. Current: \(I = \dfrac{12}{300} = 0.04\ \text{A}\). The same current flows through both resistors.
3. Voltage across the 200 Ω resistor: \(V = IR = 0.04 \times 200 = 8\ \text{V}\).

The other 4 V is across the 100 Ω resistor, and \(8 + 4 = 12\ \text{V}\), as it should be. This is a voltage divider, one of the most useful circuits in electronics.

For resistors in **parallel**, the reciprocals add instead: \(\dfrac{1}{R_{total}} = \dfrac{1}{R_1} + \dfrac{1}{R_2}\), and each branch has the full supply voltage across it.

## When Ohm's law doesn't apply

Ohm's law is not a law of nature in the way that conservation of [energy](/guides/what-is-energy) is. It describes **ohmic** materials, such as metal wires and ordinary resistors at a steady temperature, whose resistance stays constant.

Many components are **non-ohmic**:

- A **filament lamp** gets hotter as current rises, so its resistance increases. Its current–voltage graph curves.
- A **diode** lets current through in one direction only, and barely at all below a threshold voltage.
- **Thermistors** and **light-dependent resistors** change resistance with temperature or light.

You can still calculate \(R = V/I\) at any single point for these, but the ratio changes as conditions change.

## Common mistakes

- **Mixing units.** Convert milliamps to amps and kilohms to ohms before calculating. 5 mA is 0.005 A; 2.2 kΩ is 2,200 Ω.
- **Using the supply voltage for one component.** In a series circuit, each resistor gets only part of the voltage.
- **Thinking current is "used up".** The same current leaves a resistor as enters it; it's energy that gets transferred.
- **Applying Ohm's law to non-ohmic parts** as if their resistance were fixed.

## Who discovered Ohm's law?

The German physicist Georg Simon Ohm published the relationship in 1827, in a book usually translated as *The Galvanic Circuit Investigated Mathematically*. He measured how current changed with wire length and thickness using thermocouples as steady voltage sources. His work was received coolly at first in Germany, but in 1841 the Royal Society awarded him the Copley Medal. The unit of resistance, the ohm, was named after him.

The wider story of electricity runs through [Michael Faraday](/app/c/michael-faraday), who discovered electromagnetic induction, and [James Clerk Maxwell](/app/c/james-clerk-maxwell), who unified electricity and magnetism. You can ask AI portrayals of both in our [Physics tutors](/app/explore?tag=Physics). For more background, read [what is electricity](/guides/what-is-electricity).

## Practise it with an AI tutor

> "Give me five Ohm's law problems that mix mA and kΩ, one at a time. Don't show the answer until I've tried."
>
> "Draw a series and a parallel circuit in words, then ask me which resistor gets the most voltage and why."
>
> "Explain why a filament lamp isn't ohmic, then quiz me on its current–voltage graph."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the electric current and resistance chapters of OpenStax College Physics. Both worked examples were checked numerically, and the history follows Britannica's account of Georg Ohm.",
  faq: [
    {
      q: "What is Ohm's law in simple terms?",
      a: "Ohm's law says that voltage equals current times resistance (V = IR). For a fixed resistance, more voltage pushes more current through a conductor.",
    },
    {
      q: "What is the formula for Ohm's law?",
      a: "V = IR. Rearranged, I = V/R and R = V/I. Voltage is in volts, current in amps and resistance in ohms.",
    },
    {
      q: "What is the Ohm's law triangle?",
      a: "A memory aid with V on top and I and R below. Cover the quantity you want to find and the remaining letters show the formula.",
    },
    {
      q: "Does Ohm's law apply to all materials?",
      a: "No. It applies to ohmic conductors such as metal wires at constant temperature. Diodes, filament lamps and thermistors are non-ohmic.",
    },
    {
      q: "How do you calculate power using Ohm's law?",
      a: "Combine P = VI with V = IR to get P = I²R or P = V²/R. Power is in watts.",
    },
    {
      q: "Who discovered Ohm's law?",
      a: "Georg Simon Ohm, a German physicist, published it in 1827. The unit of resistance is named after him.",
    },
  ],
  sources: [
    {
      label: "OpenStax College Physics: Ohm's law",
      url: "https://openstax.org/details/books/college-physics-2e",
    },
    { label: "Britannica: Ohm's law", url: "https://www.britannica.com/science/Ohms-law" },
    { label: "Britannica: Georg Simon Ohm", url: "https://www.britannica.com/biography/Georg-Simon-Ohm" },
    {
      label: "Khan Academy: Circuits",
      url: "https://www.khanacademy.org/science/physics/circuits-topic",
    },
  ],
  related: ["what-is-electricity", "physics-formulas", "what-is-magnetism"],
};
