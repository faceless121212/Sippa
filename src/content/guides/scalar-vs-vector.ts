import type { Guide } from "./types";

export const scalarVsVector: Guide = {
  slug: "scalar-vs-vector",
  kind: "explainer",
  title: "Scalar vs Vector: What Is Magnitude in Physics?",
  seoTitle: "Scalar vs Vector Quantities and Magnitude in Physics",
  description:
    "What is a scalar in physics, what is magnitude, and how do scalars differ from vectors? Clear definitions, a full list of examples and worked problems.",
  keyword: "what is magnitude in physics",
  keywords: [
    "what is magnitude in physics",
    "what is scalar in physics",
    "scalar vs vector",
    "scalar and vector quantities",
    "examples of scalar quantities",
    "is speed a scalar or vector",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "Every quantity in physics is either a scalar or a vector, and every vector has a magnitude. Getting this sorted early saves you from a whole family of wrong answers. Here's the difference, with examples you can sort yourself.",
  body: String.raw`
## What is magnitude in physics? The short answer

**Magnitude is the size of a quantity: how much of it there is, ignoring direction.** It's a number with a unit, like 5 kg, 30 m/s or 12 N, and it is never negative.

- The magnitude of a velocity of 20 m/s north is **20 m/s** (the speed).
- The magnitude of a force of 50 N pulling left is **50 N**.
- The magnitude of a displacement of 3 m east then 4 m north is **5 m**.

So magnitude answers "how big?" Direction answers "which way?" A quantity that only needs the first answer is a **scalar**. A quantity that needs both is a **vector**.

## What is a scalar in physics?

**A scalar is a quantity fully described by a magnitude alone.** Give the number and the unit, and you've said everything there is to say.

Mass is a scalar: "2 kg" is complete. Nobody asks "2 kg in which direction?" Temperature, time, energy and speed are scalars too.

Scalars follow ordinary arithmetic. If you pour 2 litres of water into a jug that already holds 3 litres, you get 5 litres. Always.

## What is a vector?

**A vector is a quantity that needs both a magnitude and a direction.** Velocity, force, displacement, acceleration and momentum are vectors. "A force of 10 N" is incomplete; "a force of 10 N downwards" is not.

Vectors don't add like ordinary numbers, because direction matters. A 10 N push and a 10 N pull in opposite directions add to zero, not 20 N. For the full toolkit (components, adding vectors and the dot product) see [what is a vector](/guides/what-is-a-vector). This page is about telling the two kinds of quantity apart and understanding magnitude.

## Scalar and vector quantities: the list

| Scalar (magnitude only) | Vector (magnitude and direction) |
|---|---|
| distance | displacement |
| speed | velocity |
| mass | weight (a force) |
| time | acceleration |
| energy, work | force |
| power | momentum |
| temperature | impulse |
| volume, density | electric field |
| charge | magnetic field |
| pressure | torque |

Notice the pairs in the first two rows. They're the source of most mix-ups.

### Distance vs displacement

**Distance** is how far you travel along your path. **Displacement** is the straight-line change in position, with a direction. Run once round a 400 m track and you've covered a distance of 400 m, but your displacement is **zero**, because you finished where you started.

### Speed vs velocity

**Speed** is the magnitude of velocity: how fast. **Velocity** is speed in a given direction. A car going round a roundabout at a steady 30 km/h has constant speed but **changing** velocity, because its direction keeps changing. That's why it's accelerating, even though the speedometer doesn't move.

### Mass vs weight

**Mass** is how much matter something contains, in kilograms. It's a scalar and doesn't change from place to place. **Weight** is the gravitational force on that mass, \(W = mg\), in newtons, and it points down towards the centre of the planet. A 60 kg astronaut weighs about \(60 \times 9.8 = 588\ \text{N}\) on Earth and about \(60 \times 1.6 = 96\ \text{N}\) on the Moon, but their mass is 60 kg in both places.

## How to find the magnitude of a vector

When a vector is given in components, its magnitude comes from Pythagoras' theorem:

\[ |\vec{v}| = \sqrt{v_x^2 + v_y^2} \]

The vertical bars \(|\ |\) mean "the magnitude of". In three dimensions, add the third component: \(|\vec{v}| = \sqrt{v_x^2 + v_y^2 + v_z^2}\).

**Example 1.** A boat moves at 6 m/s east while the current carries it 8 m/s south. Its velocity has magnitude

\[ |\vec{v}| = \sqrt{6^2 + 8^2} = \sqrt{100} = 10\ \text{m/s} \]

and its direction is \(\tan^{-1}(8/6) \approx 53.1^\circ\) south of east.

**Example 2.** A force has components \((5,\ -12)\) N. Its magnitude is \(\sqrt{25 + 144} = \sqrt{169} = 13\ \text{N}\). The minus sign tells you about direction; the magnitude is still positive.

**Example 3: in one dimension.** If you've chosen right as positive and a ball moves at \(-4\ \text{m/s}\), its velocity is 4 m/s to the left and its speed (the magnitude) is 4 m/s. In one dimension, the magnitude is just the value without the sign.

## Can a scalar be negative?

Yes, some can, and this trips people up. A negative sign on a **scalar** isn't a direction; it's a value below zero.

- Temperature: \(-5\ ^\circ\text{C}\) is colder than \(0\ ^\circ\text{C}\), not "5 degrees pointing backwards".
- Charge: an electron's charge is negative.
- Work: friction does negative work, taking energy away (see [work and power](/guides/work-and-power-physics)).

A negative sign on a **vector component**, by contrast, does mean direction: \(-4\ \text{m/s}\) means "4 m/s in the negative direction". Magnitudes themselves are never negative.

## Multiplying scalars and vectors

Many physics formulas multiply a scalar by a vector, and the result is always a vector in the same direction (or the opposite direction if the scalar is negative):

- \(\vec{p} = m\vec{v}\): mass (scalar) × velocity (vector) = momentum (vector). See [what is momentum](/guides/what-is-momentum).
- \(\vec{F} = m\vec{a}\): mass × acceleration = force.
- \(\vec{F}_g = m\vec{g}\): mass × gravitational field = weight.

Some formulas combine two vectors to give a scalar. Work is the clearest case: \(W = Fd\cos\theta\) multiplies force and displacement (both vectors) but produces energy (a scalar). That's the dot product in action.

## How to tell if a quantity is a scalar or a vector

Ask one question: **"Does it make sense to say which way?"**

- "The temperature is 20 °C to the north"? Nonsense. Scalar.
- "The wind is blowing at 20 km/h to the north"? Makes sense. Vector.
- "The car has 50,000 J of energy towards the left"? Nonsense. Scalar.
- "The rope pulls with 50 N towards the left"? Makes sense. Vector.

## Common mistakes

- **Adding vectors like scalars.** 3 m east plus 4 m north is 5 m, not 7 m.
- **Calling speed and velocity the same thing.** A car going in a circle at constant speed is still accelerating.
- **Writing a negative magnitude.** The magnitude of \(-4\ \text{m/s}\) is 4 m/s.
- **Thinking every negative quantity is a vector.** Temperature, charge and work can be negative and are still scalars.
- **Confusing mass and weight.** Mass is in kilograms and is a scalar; weight is a force in newtons and is a vector.

## Practice problems

1. Sort these into scalars and vectors: 9.8 m/s² downwards, 70 kg, 25 J, 12 N to the right, 300 K.
   **Answer:** Vectors: 9.8 m/s² downwards, 12 N to the right. Scalars: 70 kg, 25 J, 300 K.
2. A hiker walks 5 km east, then 12 km north. Find the distance walked and the magnitude of the displacement.
   **Answer:** Distance \(= 5 + 12 = 17\ \text{km}\). Displacement magnitude \(= \sqrt{5^2 + 12^2} = 13\ \text{km}\).
3. Find the magnitude of the vector \((-9,\ 12)\).
   **Answer:** \(\sqrt{81 + 144} = \sqrt{225} = 15\).
4. A runner completes two laps of a 400 m track in 100 s. Find their average speed and average velocity.
   **Answer:** Average speed \(= 800 / 100 = 8\ \text{m/s}\). Average velocity \(= 0\), because the displacement is zero.

## Where the words came from

The words *scalar* and *vector* were introduced by the Irish mathematician William Rowan Hamilton in the 1840s, as part of his work on quaternions. Scalar comes from the Latin *scala*, a ladder or scale: a quantity you can place on a single number line. The modern vector notation used in physics was developed in the 1880s by Josiah Willard Gibbs and Oliver Heaviside, largely to write [James Clerk Maxwell](/app/c/james-clerk-maxwell)'s equations of electromagnetism more simply. You can ask Maxwell, or [Isaac Newton](/app/c/isaac-newton), to quiz you among our [Physics tutors](/app/explore?tag=Physics). For the core equations in one place, see the free [physics formula sheet](/formula-sheets/physics-formula-sheet).

## Practise it with an AI tutor

> "Give me ten quantities one at a time and make me say whether each is a scalar or a vector, and why."
>
> "Give me a two-step walk and ask me for the distance and the magnitude of the displacement."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from the vectors chapter of OpenStax University Physics and standard high school physics specifications. Worked examples use Pythagorean triples so every magnitude can be checked by hand.",
  faq: [
    {
      q: "What is magnitude in physics?",
      a: "Magnitude is the size of a quantity without its direction, such as 20 m/s or 50 N. It's always zero or positive.",
    },
    {
      q: "What is a scalar in physics?",
      a: "A scalar is a quantity described completely by a magnitude and unit, with no direction. Examples are mass, time, temperature, energy and speed.",
    },
    {
      q: "What is the difference between a scalar and a vector?",
      a: "A scalar has only a magnitude. A vector has a magnitude and a direction. Speed is a scalar; velocity is a vector.",
    },
    {
      q: "Is speed a scalar or a vector?",
      a: "Speed is a scalar. It's the magnitude of velocity, which is a vector.",
    },
    {
      q: "Is time a scalar or a vector?",
      a: "Time is a scalar. It has a size but no direction in space.",
    },
    {
      q: "Can magnitude be negative?",
      a: "No. Magnitude is a size, so it's always zero or positive. A negative sign on a vector component shows direction, not a negative size.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics Vol. 1: Vectors",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    { label: "Wikipedia: Scalar (physics)", url: "https://en.wikipedia.org/wiki/Scalar_(physics)" },
    {
      label: "Khan Academy: Vectors and scalars",
      url: "https://www.khanacademy.org/science/physics/one-dimensional-motion",
    },
  ],
  related: ["what-is-a-vector", "what-is-momentum", "work-and-power-physics", "physics-formulas"],
};
