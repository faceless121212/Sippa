import type { Guide } from "./types";

export const whatIsPi: Guide = {
  slug: "what-is-pi",
  kind: "explainer",
  title: "What Is Pi? The Number π Explained",
  seoTitle: "What Is Pi (π)? Meaning, Value and History",
  description:
    "What pi is, why it's about 3.14159, how it's used for circles, why it never ends, and how Archimedes first pinned it down, with worked examples.",
  keyword: "what is pi",
  keywords: ["what is pi", "pi number", "value of pi", "pi meaning", "why is pi 3.14", "who discovered pi"],
  published: "2026-12-26",
  updated: "2026-12-26",
  dek: "Take any circle, from a coin to a planet's orbit, and divide its circumference by its diameter. You always get the same number: π. Here's what it is, why it never ends, and how people worked it out.",
  body: String.raw`
## What is pi?

**Pi (π)** is the ratio of a circle's circumference to its diameter. It's the same for every circle, and it's approximately

\[ \pi \approx 3.14159265358979\ldots \]

In other words, the distance around any circle is a little more than three times the distance across it. Pi is a **constant**: it doesn't depend on the size of the circle, the units you use, or anything else.

## The intuition: wrapping string around a circle

Take a tin can and a piece of string. Measure across the top (the diameter), then wrap the string around the rim (the circumference). Lay that circumference out straight and you'll find the diameter fits into it three times, with a small bit left over, about 0.14 of a diameter. That "three and a bit" is π.

Do the same with a dinner plate, a bicycle wheel or a roundabout and you get the same answer. That universality is what makes π special: it's a property of circles themselves.

## The formulas: where π shows up

The two formulas everyone meets first:

\[ C = 2\pi r = \pi d \qquad\qquad A = \pi r^{2} \]

where \(r\) is the radius, \(d = 2r\) is the diameter, \(C\) is the circumference and \(A\) is the area. For solids:

\[ V_{\text{sphere}} = \tfrac{4}{3}\pi r^{3} \qquad V_{\text{cylinder}} = \pi r^{2} h \]

π also appears far from circles: in waves and oscillations ([simple harmonic motion](/guides/simple-harmonic-motion)), in probability (the bell curve), in the [unit circle](/guides/unit-circle-explained) of trigonometry, where a full turn is \(2\pi\) radians, and in [Euler's identity](/guides/eulers-identity), \(e^{i\pi} + 1 = 0\).

## Worked example: a circle of radius 5 cm

1. **Circumference:** \(C = 2\pi r = 2 \times \pi \times 5 = 10\pi \approx 31.42\) cm.
2. **Area:** \(A = \pi r^{2} = \pi \times 25 = 25\pi \approx 78.54\) cm².
3. **Sense check:** the circle fits inside a 10 cm × 10 cm square (area 100 cm²). Its area should be a bit more than three-quarters of that, and 78.54 is. In fact the ratio is exactly \(\pi/4 \approx 0.785\).

Leave answers as "\(10\pi\)" when your teacher asks for exact values; use 3.14 or the calculator's π button only when a decimal is wanted.

## Why does pi never end?

Pi is **irrational**: it can't be written as a fraction of two whole numbers, so its decimal expansion never ends and never settles into a repeating pattern. Johann Heinrich Lambert proved this in the 1760s. In 1882 Ferdinand von Lindemann went further and proved π is **transcendental**: it isn't the solution of any polynomial equation with whole-number coefficients. That result settled an ancient puzzle, showing that "squaring the circle" with only a compass and straightedge is impossible.

Fractions like \(\tfrac{22}{7} \approx 3.1429\) and \(\tfrac{355}{113} \approx 3.1415929\) are just approximations. The second is remarkably good, correct to six decimal places.

## How many digits do we need?

Computers have calculated π to more than 100 trillion digits, mostly to test hardware and algorithms. For practical work you need very few. NASA's Jet Propulsion Laboratory has explained that it uses about 15 decimal places (3.141592653589793) for interplanetary navigation, and that even 40 digits would be enough to compute the circumference of the visible universe to within the width of a hydrogen atom.

## Estimating pi yourself

You don't need a supercomputer to find π. Three classic methods work with pencil, paper or a few lines of code.

- **Measure it.** Wrap string around a can, measure it, and divide by the can's diameter. Careful measurements usually land between 3.1 and 3.2.
- **Add up a series.** The Leibniz series says

\[ \frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots \]

It's beautiful but slow: the first 1,000 terms give only 3.1406. Modern record-setting calculations use much faster series.
- **Throw darts.** Picture a quarter circle of radius 1 inside a 1-by-1 square. Its area is \(\pi/4\). Scatter random points over the square; the fraction landing inside the quarter circle approaches \(\pi/4\). This is called a **Monte Carlo** method, and it's a popular first coding exercise.

## Practice problems

1. **A bike wheel is 26 inches across.** How far does it roll in one turn? **Answer:** \(26\pi \approx 81.7\) inches. In 100 turns, about 8,168 inches, or roughly 681 feet.
2. **Pizza deal.** Is one 12-inch pizza more food than two 8-inch pizzas? **Answer:** yes. \(\pi \times 6^{2} \approx 113.1\) square inches versus \(2 \times \pi \times 4^{2} \approx 100.5\). Area grows with the square of the radius.
3. **A circular garden has area 50 m².** What's its radius? **Answer:** \(r = \sqrt{50/\pi} \approx 3.99\) m.

## Pi Day

Fans celebrate π on **March 14** (3/14), often with pie. By coincidence it is also Albert Einstein's birthday.

## Common mistakes

- **Thinking π equals 22/7.** It's close, but 22/7 is slightly too big (3.142857…).
- **Mixing up radius and diameter.** \(A = \pi r^{2}\) uses the radius. If you're given the diameter, halve it first.
- **Squaring π instead of r.** \(\pi r^{2}\) means \(\pi \times r \times r\), not \((\pi r)^{2}\).
- **Rounding too early.** Keep π exact (or use the calculator button) until the final step, then round.

## A short history

Ancient Babylonian and Egyptian scribes used values of about 3.125 and 3.16. The first rigorous method came from **Archimedes** of Syracuse in the 3rd century BC. He drew regular polygons inside and outside a circle and doubled their sides up to 96, trapping π between two bounds:

\[ 3\tfrac{10}{71} < \pi < 3\tfrac{1}{7} \quad\text{that is,}\quad 3.1408 < \pi < 3.1429 \]

In 5th-century China, Zu Chongzhi found the fraction 355/113. The Greek letter π was first used for the ratio by William Jones in 1706, and **Leonhard Euler** made it standard. Today, Pi Day is celebrated on 14 March (3/14).

You can ask [Archimedes](/app/c/archimedes) to walk you through his polygon method, or [Euler](/app/c/leonhard-euler) about \(e^{i\pi} + 1 = 0\). Both are among our [Math tutors](/app/explore?tag=Mathematics).

## Practise it with an AI tutor

> "Explain Archimedes' polygon method for estimating pi. Start with a hexagon and let me compute the perimeter myself."

> "Give me five circle problems, mixing radius and diameter, and check my circumference and area answers."

> "Why is pi irrational? Explain at a high-school level and ask me questions as you go."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard references (Britannica, Wolfram MathWorld, NASA JPL) and checked by recomputing every value, including Archimedes' bounds (223/71 ≈ 3.1408, 22/7 ≈ 3.1429) and 355/113 ≈ 3.1415929.",
  faq: [
    {
      q: "What is pi in simple terms?",
      a: "Pi is the number you get when you divide any circle's circumference by its diameter. It's about 3.14159.",
    },
    {
      q: "Why is pi 3.14?",
      a: "Because the distance around every circle is about 3.14 times the distance across it. 3.14 is pi rounded to two decimal places.",
    },
    {
      q: "Does pi ever end?",
      a: "No. Pi is irrational, so its decimal digits go on forever without repeating. This was proved by Johann Lambert in the 1760s.",
    },
    {
      q: "Who discovered pi?",
      a: "Nobody discovered it all at once. Ancient Babylonians and Egyptians used rough values, and Archimedes gave the first rigorous estimate, between 3.1408 and 3.1429.",
    },
    {
      q: "Is 22/7 equal to pi?",
      a: "No. 22/7 ≈ 3.142857 is a handy approximation but slightly larger than pi. 355/113 is much closer.",
    },
    {
      q: "How many digits of pi does NASA use?",
      a: "NASA JPL says it uses about 15 decimal places, 3.141592653589793, for interplanetary navigation.",
    },
  ],
  sources: [
    { label: "Britannica: Pi", url: "https://www.britannica.com/science/pi-mathematics" },
    { label: "Wolfram MathWorld: Pi", url: "https://mathworld.wolfram.com/Pi.html" },
    {
      label: "NASA JPL: How many decimals of pi do we really need?",
      url: "https://www.jpl.nasa.gov/edu/news/how-many-decimals-of-pi-do-we-really-need/",
    },
    { label: "Wikipedia: Pi", url: "https://en.wikipedia.org/wiki/Pi" },
  ],
  related: ["unit-circle-explained", "eulers-identity", "famous-mathematicians"],
};
