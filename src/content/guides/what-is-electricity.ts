import type { Guide } from "./types";

export const whatIsElectricity: Guide = {
  slug: "what-is-electricity",
  kind: "explainer",
  title: "What Is Electricity? Charge, Current, Voltage and Power",
  seoTitle: "What Is Electricity? A Simple Explanation for Students",
  description:
    "What is electricity? Electric charge, current, voltage and power explained simply, with AC vs DC, a worked kettle example and a short history.",
  keyword: "what is electricity",
  keywords: [
    "what is electricity",
    "electricity definition",
    "how does electricity work",
    "electric current",
    "ac vs dc",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Electricity runs nearly everything you own, but few people can say what it actually is. Here are the four ideas that explain it: charge, current, voltage and power.",
  body: String.raw`
## What is electricity?

You flick a switch and a room lights up instantly. You plug in a phone and it charges. Behind both is the same thing.

**Electricity is the set of effects caused by electric charge, either sitting still (static electricity) or moving (electric current).** In everyday use, "electricity" usually means current: charge flowing through a circuit and carrying energy from a source to a device.

## Electric charge: where it starts

All matter is made of [atoms](/guides/what-is-an-atom), which contain positively charged protons, negatively charged electrons and neutral neutrons. Charge comes in two kinds, and:

- Like charges repel (two negatives push apart).
- Opposite charges attract (a positive and a negative pull together).

Charge is measured in **coulombs** (C). One electron carries a tiny charge of \(-1.602176634 \times 10^{-19}\ \text{C}\) (an exact value, by definition, since 2019).

**Static electricity** is charge that has built up and stays put. Rub a balloon on your hair and electrons move from your hair to the balloon. The balloon becomes negative, your hair positive, and they attract.

## Current: charge on the move

In a metal wire, some electrons are only loosely held by their atoms and can drift freely. Connect the wire to a battery and these electrons drift steadily through it. That flow of charge is an **electric current**.

Current is the rate of flow of charge:

\[ I = \frac{Q}{t} \]

It's measured in **amperes** (A). One amp means one coulomb of charge passing a point every second, which is about \(6.24 \times 10^{18}\) electrons per second.

One surprise: the electrons themselves drift very slowly, often less than a millimetre per second. The light turns on instantly because the electric field that pushes them travels through the circuit at close to the speed of light, so electrons all along the wire start moving almost at once.

## Voltage: the push

Charge doesn't flow on its own. It needs a push, supplied by a battery, generator or solar cell. That push is the **voltage**, or potential difference, measured in volts (V).

Voltage is the energy given to each coulomb of charge: 1 volt means 1 joule per coulomb. A 9 V battery gives each coulomb 9 joules of energy, which the charge delivers to components as it flows round the circuit.

How much current flows depends on the voltage and on the **resistance** of the circuit. That relationship is [Ohm's law](/guides/ohms-law): \(V = IR\).

## Power: how fast energy is delivered

Electrical **power** is the rate at which energy is transferred, measured in watts (W):

\[ P = VI \]

Your electricity bill counts energy in **kilowatt-hours** (kWh): one kWh is the energy used by a 1,000 W appliance running for one hour.

### Worked example: boiling a kettle

A 2,000 W kettle runs on a 230 V supply for 3 minutes. What current does it draw, and how much energy does it use?

1. Current: \(I = \dfrac{P}{V} = \dfrac{2000}{230} \approx 8.7\ \text{A}\).
2. Time in hours: 3 minutes is \(\dfrac{3}{60} = 0.05\ \text{h}\).
3. Energy: \(2\ \text{kW} \times 0.05\ \text{h} = 0.1\ \text{kWh}\).

So one boil uses a tenth of a kilowatt-hour. In joules, that's \(2000 \times 180 = 360{,}000\ \text{J}\). For more on joules, see [what is energy](/guides/what-is-energy).

## AC vs DC

- **Direct current (DC)** flows in one direction. Batteries, phones and laptops use DC.
- **Alternating current (AC)** reverses direction many times a second: 50 times per second (50 Hz) in Europe and much of the world, 60 Hz in North America.

Mains electricity is AC because its voltage is easy to raise and lower with transformers. Power stations send electricity at very high voltages, which means low currents and less energy lost as heat in the cables, then step it down for homes. Your phone charger converts it back to low-voltage DC.

## Where electricity comes from

Most of the world's electricity is made by **electromagnetic induction**: spinning a magnet inside coils of wire (or coils inside a magnet) produces a current. The spinning might be driven by steam from burning fuel or nuclear fission, or by wind or flowing water. Solar panels are the main exception: they turn light directly into current using semiconductors. Electricity and [magnetism](/guides/what-is-magnetism) turn out to be two sides of the same force.

## Common mistakes

- **Thinking current gets "used up".** The same current flows all the way round a series circuit. Energy is transferred, not charge.
- **Confusing voltage and current.** Voltage is the push; current is the flow.
- **Mixing up conventional current and electron flow.** By convention, current flows from + to −. Electrons actually drift from − to +. The convention was set before electrons were discovered.
- **Thinking high voltage alone is what's dangerous.** Harm comes from current through the body, which depends on voltage and the body's resistance. Treat mains electricity as dangerous, always.

## A short history of electricity

Ancient Greeks noticed that rubbed amber attracts light objects; the word "electricity" comes from the Greek *elektron*, meaning amber. William Gilbert studied the effect in 1600. Benjamin Franklin showed in the 1750s that lightning is electrical. Alessandro Volta built the first battery in 1800. In 1831 [Michael Faraday](/app/c/michael-faraday) discovered electromagnetic induction, the basis of every generator, and in the 1860s [James Clerk Maxwell](/app/c/james-clerk-maxwell) united electricity, magnetism and light in one theory. [Nikola Tesla](/app/c/nikola-tesla) helped make AC power practical in the 1880s and 1890s.

Ask AI portrayals of all three in our [Physics tutors](/app/explore?tag=Physics).

## Practise it with an AI tutor

> "Ask me to explain the difference between voltage, current and power using an analogy of my choice, then point out where my analogy breaks down."
>
> "Give me three problems using P = VI and kWh, one at a time, and check my unit conversions."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the electric charge, current and circuits chapters of OpenStax College Physics, using NIST's exact value of the elementary charge. The kettle example was checked numerically, and the history follows Britannica.",
  faq: [
    {
      q: "What is electricity in simple words?",
      a: "Electricity is what happens when electric charge builds up or moves. Moving charge, called current, carries energy through wires to power devices.",
    },
    {
      q: "What is electricity made of?",
      a: "Electricity isn't a substance. It's the effect of charged particles, usually electrons, building up or flowing through a conductor.",
    },
    {
      q: "What is the difference between voltage and current?",
      a: "Voltage is the push that drives charge round a circuit (energy per coulomb, in volts). Current is the rate at which charge flows (in amps).",
    },
    {
      q: "What is the difference between AC and DC?",
      a: "Direct current flows one way, as from a battery. Alternating current reverses direction many times a second; mains electricity is AC at 50 or 60 Hz.",
    },
    {
      q: "How is electricity generated?",
      a: "Mostly by electromagnetic induction: turbines spin magnets inside coils of wire, driven by steam, wind or water. Solar panels convert light directly into electricity.",
    },
    {
      q: "Who discovered electricity?",
      a: "No single person. Ancient Greeks observed static electricity, Franklin linked it to lightning, Volta built the first battery in 1800 and Faraday discovered induction in 1831.",
    },
  ],
  sources: [
    {
      label: "OpenStax College Physics 2e: Electric charge and electric field",
      url: "https://openstax.org/details/books/college-physics-2e",
    },
    { label: "NIST: Elementary charge", url: "https://physics.nist.gov/cgi-bin/cuu/Value?e" },
    { label: "Britannica: Electricity", url: "https://www.britannica.com/science/electricity" },
  ],
  related: ["ohms-law", "what-is-magnetism", "what-is-energy"],
};
