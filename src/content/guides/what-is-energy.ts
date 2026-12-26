import type { Guide } from "./types";

export const whatIsEnergy: Guide = {
  slug: "what-is-energy",
  kind: "explainer",
  title: "What Is Energy? A Clear Explanation With Examples",
  seoTitle: "What Is Energy? Definition, Types and Examples",
  description:
    "What is energy in physics? A plain-English definition, the main types of energy, the formulas for kinetic and potential energy, and a worked example.",
  keyword: "what is energy",
  keywords: [
    "what is energy",
    "energy definition physics",
    "types of energy",
    "what is energy in physics",
    "law of conservation of energy",
    "kinetic and potential energy",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Energy is the most useful idea in physics, and one of the hardest to define. Here's what it actually means, the forms it takes, and how to calculate it.",
  body: String.raw`
## What is energy? The short answer

**Energy is the capacity to do work: to make something move, heat up, change or give off light.** It is measured in joules (J). It is never created or destroyed. It only changes form or moves from one object to another.

That last sentence, the **law of conservation of energy**, is why the idea is so powerful. You don't need to follow every detail of a process. You just track where the energy goes.

## Energy in everyday life

Think about a cup of tea. Chemical energy stored in gas or a power station's fuel becomes thermal energy in the kettle. Some of it warms the water, some warms the air in the kitchen, and a little becomes sound as the kettle rumbles. The total at the end equals the total at the start. It's just spread out into less useful forms.

Or think about a roller coaster. At the top of the first hill the car has lots of **potential energy** because it's high up. As it plunges down, that becomes **kinetic energy**, the energy of motion. Friction and air resistance turn a little into heat on each loop, which is why every later hill must be lower than the first.

## The main types of energy

Physicists group energy into two big families.

**Kinetic energy** is energy of motion:
- moving objects (a thrown ball, a car)
- thermal energy, the random motion of atoms and molecules
- sound, which is vibrating particles
- electrical energy carried by moving charges

**Potential energy** is stored energy, due to position or arrangement:
- gravitational (a book on a high shelf)
- elastic (a stretched spring or rubber band)
- chemical (bonds in food, fuel and batteries)
- nuclear (the nucleus of an atom)

**Radiant energy**, light and other electromagnetic waves, carries energy through empty space. That's how sunlight reaches Earth.

## The formulas for energy

The two formulas you'll use most are for kinetic energy and gravitational potential energy:

\[ KE = \tfrac{1}{2}mv^2 \qquad PE = mgh \]

where \(m\) is the mass in kilograms, \(v\) the speed in m/s, \(g \approx 9.81\ \text{m/s}^2\) the gravitational field strength, and \(h\) the height in metres.

Notice that kinetic energy depends on the **square** of speed. Double your speed and you have four times the kinetic energy. This is why a crash at 60 mph is far more dangerous than one at 30 mph.

Energy is closely linked to **work**, which is energy transferred by a force: \(W = Fd\cos\theta\). **Power** is the rate of transfer, \(P = W/t\), measured in watts (1 W = 1 J/s).

And Einstein showed that mass itself is a form of energy:

\[ E = mc^2 \]

A tiny amount of mass holds an enormous amount of energy, because \(c\), the speed of light, is about \(3 \times 10^8\) m/s.

## Worked example: how fast does a dropped ball land?

You drop a 2 kg ball from a height of 1.5 m. Ignoring air resistance, how fast is it moving when it hits the floor?

1. Potential energy at the top: \(PE = mgh = 2 \times 9.81 \times 1.5 = 29.43\ \text{J}\).
2. At the floor, all of it has become kinetic energy: \(\tfrac{1}{2}mv^2 = 29.43\).
3. Solve for speed: \(v^2 = \dfrac{2 \times 29.43}{2} = 29.43\), so \(v \approx 5.42\ \text{m/s}\).

Notice the mass cancels: \(mgh = \tfrac{1}{2}mv^2\) gives \(v = \sqrt{2gh}\). Without air resistance, a heavy ball and a light ball land at the same speed, just as Galileo argued.

A second example: a 1,000 kg car moving at 20 m/s (about 45 mph) has \(KE = \tfrac{1}{2}(1000)(20^2) = 200{,}000\ \text{J}\). That's 200 kJ that the brakes must turn into heat to stop it.

## Common mistakes

- **Confusing energy with force or power.** Force is a push or pull (newtons), energy is the capacity to do work (joules), and power is how fast energy is transferred (watts).
- **Forgetting to square the speed** in \(\tfrac{1}{2}mv^2\).
- **Saying energy is "used up".** It isn't destroyed. It becomes less useful, usually low-temperature heat. That's what "energy efficiency" measures.
- **Mixing units.** Food labels use kilocalories (1 kcal ≈ 4,184 J), and electricity bills use kilowatt-hours (1 kWh = 3.6 million J).

## Where the idea of energy came from

The word comes from the Greek *energeia*, "activity". The modern concept took shape in the 1800s. James Joule showed that mechanical work and heat are interchangeable, and Hermann von Helmholtz and others stated the conservation of energy as a general law. Earlier, Leibniz had argued that a quantity he called *vis viva* (\(mv^2\), twice the modern kinetic energy) was conserved in collisions, against followers of Newton and Descartes, who focused on momentum. Both camps were partly right: momentum and energy are both conserved, in different ways. You can see the full debate in our guide to [momentum](/guides/what-is-momentum).

You can ask Newton, Leibniz or Faraday themselves (AI portrayals of them) to explain it with our [Physics tutors](/app/explore?tag=Physics).

## Energy units compared

Energy is measured in joules in science, but you will meet several other units:

| Unit | In joules | Where you see it |
|---|---|---|
| joule (J) | 1 | physics problems |
| kilojoule (kJ) | 1,000 | food labels in many countries |
| food Calorie (kcal) | 4,184 | food labels in the US |
| kilowatt-hour (kWh) | 3,600,000 | electricity bills |
| electronvolt (eV) | \(1.602 \times 10^{-19}\) | atoms and particles |

A kilowatt-hour is the energy a 1,000 W appliance uses in an hour, and a single kWh could lift a 1,000 kg car more than 360 m.

## Practice problems

1. What is the kinetic energy of a 1,000 kg car travelling at 20 m/s?
   **Answer:** \(KE = \tfrac{1}{2}mv^2 = \tfrac{1}{2} \times 1{,}000 \times 20^2 = 200{,}000\ \text{J} = 200\ \text{kJ}\).
2. How much gravitational potential energy does a 50 kg box gain when lifted 3 m?
   **Answer:** \(PE = mgh = 50 \times 9.81 \times 3 \approx 1{,}470\ \text{J}\).
3. A 60 W bulb is on for 2 hours. How much energy does it use?
   **Answer:** \(E = Pt = 60 \times 7{,}200 = 432{,}000\ \text{J}\), which is 0.12 kWh.
4. A roller coaster starts at rest at the top of a 45 m drop. Ignoring friction, how fast is it going at the bottom?
   **Answer:** All the potential energy becomes kinetic energy: \(v = \sqrt{2gh} = \sqrt{2 \times 9.81 \times 45} \approx 29.7\ \text{m/s}\), about 107 km/h. Real coasters are a little slower because friction and air resistance turn some of the energy into heat.

## Practise it with an AI tutor

> "Give me a roller-coaster energy problem. Let me set up the energy bookkeeping myself, then tell me where any energy went missing."
>
> "Ask me three questions that check whether I really understand the difference between energy, work and power."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard introductory physics definitions (OpenStax College Physics). The worked examples were checked numerically, and the history follows standard accounts of Joule and Helmholtz.",
  faq: [
    {
      q: "What is energy in simple words?",
      a: "Energy is the ability to make things happen: to move something, heat it, light it up or change it. It's measured in joules and can change form but never disappear.",
    },
    {
      q: "What are the main types of energy?",
      a: "Kinetic energy (motion, heat, sound, electricity) and potential energy (gravitational, elastic, chemical, nuclear), plus radiant energy carried by light.",
    },
    {
      q: "What is the law of conservation of energy?",
      a: "Energy cannot be created or destroyed, only transferred or transformed. The total energy of an isolated system stays constant.",
    },
    {
      q: "What is the unit of energy?",
      a: "The joule (J). One joule is the work done by a force of one newton over one metre. Other units include calories, kilowatt-hours and electronvolts.",
    },
    {
      q: "What is the difference between energy and power?",
      a: "Energy is an amount (joules); power is how fast energy is transferred (watts, joules per second). A 100 W bulb uses 100 J every second.",
    },
    {
      q: "Is heat a form of energy?",
      a: "Heat is energy transferred because of a temperature difference. The energy stored in the random motion of particles is called thermal energy.",
    },
  ],
  sources: [
    {
      label: "OpenStax College Physics: Work, energy and energy resources",
      url: "https://openstax.org/details/books/college-physics-2e",
    },
    { label: "Britannica: Energy", url: "https://www.britannica.com/science/energy" },
    {
      label: "Khan Academy: Work and energy",
      url: "https://www.khanacademy.org/science/physics/work-and-energy",
    },
  ],
  related: ["physics-formulas", "what-is-momentum", "plancks-constant"],
};
