import type { Guide } from "./types";

export const whatIsAVector: Guide = {
  slug: "what-is-a-vector",
  kind: "explainer",
  title: "What Is a Vector? A Clear Explanation With Examples",
  seoTitle: "What Is a Vector? Definition, Examples and Formulas",
  description:
    "What is a vector? A plain-English explanation of magnitude and direction, vector addition, components and the dot product, with worked examples.",
  keyword: "what is a vector",
  keywords: [
    "what is a vector",
    "vector definition",
    "vector in physics",
    "vector in math",
    "vector vs scalar",
    "magnitude of a vector",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "A vector is a quantity with both a size and a direction. Once you can draw an arrow and split it into components, most of mechanics and a lot of maths open up.",
  body: String.raw`
## What is a vector? The short answer

A **vector** is a quantity that has both a **magnitude** (how much) and a **direction** (which way). Velocity, force and displacement are vectors. Temperature, mass and time are not: they have a size but no direction, so they are called **scalars**.

If someone tells you a car is going 60 km/h, that's a speed, a scalar. If they say it's going 60 km/h *north*, that's a velocity, a vector.

## The intuition: arrows

The easiest way to picture a vector is as an arrow. The length of the arrow is the magnitude and the way it points is the direction. Two arrows with the same length and the same direction are the same vector, wherever you draw them on the page.

Think about walking across a park. You walk 3 metres east, then 4 metres north. You've walked 7 metres in total, but your **displacement**, the arrow from where you started to where you finished, is only 5 metres long, pointing roughly north-east. Distance is a scalar; displacement is a vector. That difference is exactly why vectors matter.

## Writing vectors down: components

Arrows are good for intuition, but for calculation we break a vector into **components**: how far it goes along each axis. The park walk above becomes:

\[ \vec{v} = (3,\ 4) \]

meaning 3 units along \(x\) (east) and 4 units along \(y\) (north). In three dimensions you add a third number for \(z\). You'll also see the same vector written as \(3\hat{\imath} + 4\hat{\jmath}\), where \(\hat{\imath}\) and \(\hat{\jmath}\) are unit vectors along the axes.

The **magnitude** comes from Pythagoras' theorem:

\[ |\vec{v}| = \sqrt{v_x^2 + v_y^2} \]

and the **direction**, as an angle from the \(x\)-axis, from trigonometry:

\[ \theta = \tan^{-1}\!\left(\frac{v_y}{v_x}\right) \]

## Worked example: the walk across the park

Take \(\vec{v} = (3,\ 4)\).

1. **Magnitude:** \(|\vec{v}| = \sqrt{3^2 + 4^2} = \sqrt{25} = 5\) metres.
2. **Direction:** \(\theta = \tan^{-1}(4/3) \approx 53.1^\circ\) north of east.

Now add a second walk, \(\vec{w} = (1,\ -2)\): 1 metre east and 2 metres south.

3. **Addition** works component by component: \(\vec{v} + \vec{w} = (3+1,\ 4-2) = (4,\ 2)\). Graphically, you place the tail of the second arrow at the head of the first, which is the "tip-to-tail" rule.
4. **Dot product** multiplies matching components and adds them: \(\vec{v} \cdot \vec{w} = 3 \times 1 + 4 \times (-2) = -5\). A negative dot product tells you the two vectors point more away from each other than towards each other.

The dot product also equals \(|\vec{v}||\vec{w}|\cos\theta\), which is how physicists calculate the work done by a force: only the part of the force along the motion counts.

## Vectors in physics and in maths

In **physics**, vectors describe anything with direction: displacement, velocity, acceleration, force, momentum, electric and magnetic fields. Newton's second law, \(\vec{F} = m\vec{a}\), is a vector equation: it holds separately in the \(x\), \(y\) and \(z\) directions. That's why physics problems so often start with "resolve the forces into components". Our guide to [free body diagrams](/guides/free-body-diagrams) shows this in action, and [projectile motion](/guides/projectile-motion) is a vector problem in disguise.

In **maths**, a vector is more general: any list of numbers that you can add together and multiply by a number. In [linear algebra](/guides/what-is-a-matrix), vectors can have hundreds of components, and matrices transform them. A colour (red, green, blue), a word's meaning in a language model, or a list of exam scores can all be treated as vectors.

## Scaling vectors and unit vectors

You can also multiply a vector by an ordinary number, a scalar. Multiplying stretches or shrinks the arrow without changing its direction, unless the number is negative, which flips it: \(2 \times (3,\ 4) = (6,\ 8)\) and \(-1 \times (3,\ 4) = (-3,\ -4)\).

Dividing a vector by its own magnitude gives a **unit vector**, an arrow of length 1 that only describes direction. For our park walk, \((3,\ 4)/5 = (0.6,\ 0.8)\). Unit vectors are useful whenever you know which way something points and want to set its size separately, for example "a force of 50 N in the direction of the rope".

## Common mistakes

- **Adding magnitudes instead of vectors.** 3 m east plus 4 m north is 5 m, not 7 m. Add components, then find the magnitude.
- **Mixing up sine and cosine.** For an angle measured from the \(x\)-axis, \(v_x = |\vec{v}|\cos\theta\) and \(v_y = |\vec{v}|\sin\theta\). If the angle is measured from the \(y\)-axis, they swap.
- **Ignoring signs.** West and south are negative components. Dropping a minus sign is the most common error in mechanics.
- **Forgetting the calculator quadrant.** \(\tan^{-1}\) only returns angles between −90° and 90°. For a vector like \((-3,\ 4)\), add 180° or think about which quadrant the arrow is in.

## A short history

The idea of combining motions as arrows goes back to the parallelogram rule for forces, used by Simon Stevin and Isaac Newton in the 16th and 17th centuries. Modern vector notation was developed in the 1880s by Josiah Willard Gibbs and Oliver Heaviside, who distilled it from William Rowan Hamilton's quaternions. They wanted a simpler language for James Clerk Maxwell's equations of electromagnetism, which are naturally written with vectors.

You can ask [Newton or Maxwell](/app/explore?tag=Physics) about vectors in Sippa, where AI portrayals of historical scientists tutor you, or try [Euler and Gauss](/app/explore?tag=Mathematics) for the maths side.

## Practise it with an AI tutor

> "Give me a vector in component form and ask me to find its magnitude and direction. Don't tell me the answer until I've tried."
>
> "Explain the difference between distance and displacement using a walk around my neighbourhood, then test me with two questions."
>
> "Check my working: I added (2, −5) and (−1, 3) and got (1, 8)."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard definitions in introductory physics and linear algebra textbooks (OpenStax University Physics, Volume 1). All worked-example numbers were checked by calculation.",
  faq: [
    {
      q: "What is a vector in simple terms?",
      a: "A vector is a quantity with both a size and a direction, usually drawn as an arrow. Velocity, force and displacement are vectors.",
    },
    {
      q: "What is the difference between a vector and a scalar?",
      a: "A scalar has only a size (mass, temperature, speed). A vector has a size and a direction (velocity, force, displacement).",
    },
    {
      q: "How do you find the magnitude of a vector?",
      a: "Square each component, add them and take the square root. For (3, 4) that's √(9 + 16) = 5.",
    },
    {
      q: "Is speed a vector?",
      a: "No. Speed is a scalar. Velocity, which is speed in a given direction, is a vector.",
    },
    {
      q: "How do you add two vectors?",
      a: "Add their matching components: (3, 4) + (1, −2) = (4, 2). Graphically, place the second arrow's tail at the first arrow's head.",
    },
    {
      q: "What is a unit vector?",
      a: "A vector with magnitude 1 that shows only a direction. You get one by dividing a vector by its magnitude.",
    },
  ],
  sources: [
    {
      label: "OpenStax University Physics, Volume 1: Vectors",
      url: "https://openstax.org/details/books/university-physics-volume-1",
    },
    { label: "Euclidean vector (Wikipedia)", url: "https://en.wikipedia.org/wiki/Euclidean_vector" },
    { label: "Vector (Wolfram MathWorld)", url: "https://mathworld.wolfram.com/Vector.html" },
  ],
  related: ["free-body-diagrams", "projectile-motion", "what-is-a-matrix"],
};
