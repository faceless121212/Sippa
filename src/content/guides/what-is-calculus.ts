import type { Guide } from "./types";

export const whatIsCalculus: Guide = {
  slug: "what-is-calculus",
  kind: "explainer",
  title: "What Is Calculus? A Plain-English Introduction",
  seoTitle: "What Is Calculus? A Simple Explanation for Beginners",
  description:
    "Calculus is the maths of change. Learn what derivatives and integrals are, how they connect, what calculus is used for and how to start learning it.",
  keyword: "what is calculus",
  keywords: [
    "what is calculus",
    "calculus explained",
    "calculus for beginners",
    "what is calculus used for",
    "differential and integral calculus",
  ],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Calculus has a fearsome reputation, but its core ideas fit in a paragraph. It's the mathematics of things that change: how fast, and how much in total. Here's the big picture before any formulas.",
  body: String.raw`
## What is calculus?

**Calculus is the branch of mathematics that studies continuous change.** It answers two kinds of question: *how fast is something changing right now?* and *how much has built up over time?*

The first question is answered by the **derivative**, the core of differential calculus. The second is answered by the **integral**, the core of integral calculus. The surprise at the heart of the subject, called the fundamental theorem of calculus, is that these two ideas are opposites of each other.

## The intuition: a car journey

Picture a drive along a motorway.

- Your **speedometer** shows how fast your position is changing at one instant. That's a derivative: the rate of change of distance with respect to time.
- Your **trip counter** shows how far you've gone in total. If you knew your speed at every moment, you could add up all those tiny bits of distance to get the total. That's an integral: the accumulation of a rate.

Ordinary algebra handles constant speed easily: 60 miles per hour for 2 hours is 120 miles. Calculus handles the realistic case where your speed changes every second. It does this by looking at smaller and smaller intervals of time, an idea made precise by the **limit**.

## The three big ideas

**1. Limits.** What value does an expression approach as something gets closer and closer to a point? Limits let calculus talk about "instantaneous" change without dividing by zero. See [what is a limit](/guides/what-is-a-limit-in-calculus).

**2. Derivatives.** The derivative of a function gives its rate of change, or the slope of its graph at each point. If position is \(s(t) = 5t^2\), then velocity is the derivative:

\[ s'(t) = 10t \]

So at \(t = 3\) seconds the velocity is 30 units per second. See [what is a derivative](/guides/what-is-a-derivative).

**3. Integrals.** The integral adds up infinitely many tiny pieces, which is the same as finding the area under a curve. Integrating the velocity \(10t\) from 0 to 3 gives back the distance:

\[ \int_0^3 10t \, dt = 5(3)^2 - 0 = 45 \]

See [what is an integral](/guides/what-is-an-integral).

## A worked example: the falling ball

Drop a ball from rest. Near Earth's surface its speed grows by about 9.8 metres per second every second, so its velocity is \(v(t) = 9.8t\).

How far has it fallen after 3 seconds? The speed isn't constant, so "speed × time" doesn't work directly. Calculus says: integrate the velocity.

\[ \int_0^3 9.8t \, dt = 4.9t^2 \Big|_0^3 = 4.9 \times 9 = 44.1 \text{ m} \]

And how fast is it going at 3 seconds? Differentiate the distance \(4.9t^2\) to get \(9.8t\), which is \(29.4\) m/s. One idea undoes the other, exactly as the fundamental theorem promises.

## What is calculus used for?

- **Physics and engineering:** motion, forces, electricity, fluid flow, and designing bridges and circuits.
- **Economics:** marginal cost and revenue are derivatives, and optimisation finds the best price or output.
- **Medicine and biology:** drug concentrations over time, population growth and the spread of disease.
- **Computer science and AI:** training a neural network uses derivatives (gradient descent) to reduce errors step by step.
- **Everyday tech:** GPS, graphics and physics in video games, and weather forecasts all rest on calculus.

## Common misconceptions

- **"Calculus is about memorising rules."** The rules (power rule, chain rule) are shortcuts. The ideas, rates and accumulation, are what you need to understand first.
- **"You need to be a genius."** Calculus needs solid algebra and functions. Most people who struggle are missing a prerequisite, not the talent. See [is calculus hard?](/guides/is-calculus-hard).
- **"Derivatives and integrals are separate topics."** They're two sides of one idea, linked by the fundamental theorem of calculus.

## How to start learning calculus

1. **Check your algebra.** Factoring, rearranging equations and working with exponents come up in almost every calculus problem.
2. **Get comfortable with functions and graphs.** Know what \(f(x)\) means, what straight-line slopes are, and how common graphs look.
3. **Learn limits first, briefly.** You need the idea, not every technique, before derivatives make sense.
4. **Do derivatives, then integrals.** Practise lots of short problems, and always connect each rule back to rates and areas.
5. **Use free resources.** OpenStax Calculus Volume 1 is a complete free textbook; pair it with practice problems and an AI tutor that checks your working.

## A short history of calculus

The roots go back to **Archimedes**, who around 250 BC found areas and volumes by slicing shapes into ever-thinner pieces. Mathematicians in 14th-century Kerala in India worked out infinite series for trigonometric functions. In 17th-century Europe, Fermat, Descartes and others found slopes of curves.

Then, in the 1660s and 1670s, **Isaac Newton** and **Gottfried Wilhelm Leibniz** independently turned these techniques into a single system with general rules. Leibniz's notation, \(\tfrac{dy}{dx}\) and \(\int\), is the one we still use. Their dispute over who came first became one of the most bitter in science; read [who invented calculus](/guides/who-invented-calculus). In the 1700s **Leonhard Euler** made calculus the language of physics, and in the 1800s mathematicians like Cauchy gave limits a rigorous footing.

You can ask Newton or Leibniz to explain calculus their way with Sippa's [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Explain the difference between a derivative and an integral using a real situation I choose. Then ask me three questions to check I understood."

> "I'm starting calculus next term. Test my algebra and functions first and tell me exactly which gaps to fix."

> "Give me a position function and let me work out velocity at three times. Don't show the method unless I ask."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard textbook treatments (OpenStax Calculus Volume 1) and checked for accuracy. Every worked example was verified by calculation.",
  faq: [
    {
      q: "What is calculus in simple terms?",
      a: "Calculus is the maths of change. Derivatives measure how fast something is changing at an instant, and integrals add up a changing quantity to find a total.",
    },
    {
      q: "What are the two main types of calculus?",
      a: "Differential calculus, which studies rates of change (derivatives), and integral calculus, which studies accumulation and areas (integrals). The fundamental theorem of calculus connects them.",
    },
    {
      q: "What is calculus used for in real life?",
      a: "Physics, engineering, economics, medicine, computer graphics and machine learning all use calculus, for example to model motion, optimise costs, track drug levels or train neural networks.",
    },
    {
      q: "What math do you need before calculus?",
      a: "Solid algebra, functions and graphs, and some trigonometry. Most courses call this precalculus.",
    },
    {
      q: "Who invented calculus?",
      a: "Isaac Newton and Gottfried Wilhelm Leibniz developed calculus independently in the second half of the 17th century, building on earlier work by Archimedes, Fermat and others.",
    },
    {
      q: "Can I learn calculus on my own?",
      a: "Yes. Free resources like OpenStax Calculus and Khan Academy cover a full course, and an AI tutor can answer questions and check your working along the way.",
    },
  ],
  sources: [
    { label: "OpenStax Calculus Volume 1", url: "https://openstax.org/details/books/calculus-volume-1" },
    {
      label: "Calculus (Encyclopaedia Britannica)",
      url: "https://www.britannica.com/science/calculus-mathematics",
    },
    { label: "Khan Academy: Calculus 1", url: "https://www.khanacademy.org/math/calculus-1" },
  ],
  related: ["what-is-a-derivative", "what-is-an-integral", "is-calculus-hard"],
};
