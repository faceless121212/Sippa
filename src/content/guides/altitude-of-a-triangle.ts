import type { Guide } from "./types";

export const altitudeOfATriangle: Guide = {
  slug: "altitude-of-a-triangle",
  kind: "howto",
  title: "How to Find the Altitude of a Triangle (Every Method)",
  seoTitle: "How to Find the Altitude of a Triangle: 5 Methods",
  description:
    "Find the altitude (height) of any triangle: from the area, in right, equilateral and isosceles triangles, with Heron's formula, and from coordinates.",
  keyword: "how to find altitude geometry",
  keywords: [
    "how to find altitude geometry",
    "altitude of a triangle",
    "how to find the height of a triangle",
    "altitude formula",
    "altitude of an equilateral triangle",
    "altitude to the hypotenuse",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  dek: "The altitude of a triangle is its height: the perpendicular distance from a corner to the opposite side. Which formula you use depends on what you already know, and there are five common cases.",
  body: String.raw`
## What is the altitude of a triangle?

**An altitude is a line segment from one vertex (corner) that meets the opposite side, or the line that side lies on, at a right angle.** Its length is the triangle's **height** for that side, which is then called the **base**.

Every triangle has **three altitudes**, one from each vertex. They have different lengths unless the triangle is equilateral, and all three lines meet at a single point called the **orthocenter**.

Where the altitude lands depends on the triangle's shape:

- **Acute triangle:** all three altitudes fall inside the triangle.
- **Right triangle:** two of the altitudes are the legs themselves, and the third goes from the right angle to the hypotenuse.
- **Obtuse triangle:** two altitudes fall *outside* the triangle, so you extend the base with a dotted line to meet them at a right angle.

## Method 1: from the area

The area formula links base and height:

\[ A = \frac{1}{2} b h \quad \Longrightarrow \quad h = \frac{2A}{b} \]

**A triangle has area 36 cm² and base 9 cm. Find the altitude to that base.**

\[ h = \frac{2 \times 36}{9} = \frac{72}{9} = 8 \text{ cm} \]

This is the most useful formula on the page, because every other method can end with it: find the area some other way, then divide twice the area by the base you care about.

## Method 2: right triangles

In a right triangle with legs \(a\) and \(b\) and hypotenuse \(c\), the legs are already altitudes to each other. The interesting one is the altitude to the hypotenuse. Writing the area two ways, \(\tfrac{1}{2}ab = \tfrac{1}{2}ch\), gives:

\[ h = \frac{ab}{c} \]

**A right triangle has legs 6 and 8. Find the altitude to the hypotenuse.**

First the hypotenuse, by Pythagoras: \(c = \sqrt{6^2 + 8^2} = \sqrt{100} = 10\). Then

\[ h = \frac{6 \times 8}{10} = 4.8 \]

There's also a neat geometric-mean fact: the altitude to the hypotenuse splits it into two pieces \(p\) and \(q\), and \(h^2 = pq\). Here the pieces are 3.6 and 6.4, and \(3.6 \times 6.4 = 23.04 = 4.8^2\). ✓

## Method 3: equilateral triangles

The altitude of an equilateral triangle cuts it into two 30-60-90 right triangles, with hypotenuse \(s\) and short leg \(\tfrac{s}{2}\). Pythagoras gives:

\[ h = \sqrt{s^2 - \left(\frac{s}{2}\right)^2} = \frac{\sqrt{3}}{2} s \]

**Find the altitude of an equilateral triangle with side 10.**

\[ h = \frac{\sqrt{3}}{2} \times 10 = 5\sqrt{3} \approx 8.66 \]

All three altitudes are the same length, and each one also bisects the base and the angle it starts from.

## Method 4: isosceles triangles

In an isosceles triangle, the altitude to the base lands exactly at the base's midpoint. That makes a right triangle with hypotenuse equal to a leg \(a\) and one side equal to half the base \(\tfrac{b}{2}\):

\[ h = \sqrt{a^2 - \left(\frac{b}{2}\right)^2} \]

**An isosceles triangle has equal sides 13 and base 10. Find its height.**

\[ h = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12 \]

So its area is \(\tfrac{1}{2} \times 10 \times 12 = 60\).

## Method 5: any triangle, using Heron's formula

If you know all three sides but no angles, find the area with **Heron's formula**, then use Method 1. With sides \(a, b, c\) and semi-perimeter \(s = \tfrac{a + b + c}{2}\):

\[ A = \sqrt{s(s - a)(s - b)(s - c)} \]

**A triangle has sides 5, 6 and 7. Find the altitude to the side of length 7.**

The semi-perimeter is \(s = \tfrac{5 + 6 + 7}{2} = 9\). Then

\[ A = \sqrt{9 \times 4 \times 3 \times 2} = \sqrt{216} = 6\sqrt{6} \approx 14.70 \]

\[ h = \frac{2A}{7} = \frac{12\sqrt{6}}{7} \approx 4.20 \]

If you know two sides and the angle between them instead, the area is \(\tfrac{1}{2}ab\sin C\), and the altitude from the end of side \(a\) onto side \(b\) is simply \(a \sin C\). That's the trigonometry shortcut.

## Bonus: the altitude from coordinates

When the vertices are points on a grid, the altitude from \(C\) is the distance from \(C\) to the line through \(A\) and \(B\).

**Find the altitude from \(C(2, 7)\) to the side through \(A(0, 1)\) and \(B(6, 4)\).**

The line \(AB\) has slope \(\tfrac{4 - 1}{6 - 0} = \tfrac{1}{2}\), so its equation is \(y = \tfrac{1}{2}x + 1\), or \(x - 2y + 2 = 0\). The distance from a point \((x_0, y_0)\) to the line \(Ax + By + C = 0\) is \(\tfrac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}\):

\[ h = \frac{|2 - 14 + 2|}{\sqrt{1^2 + (-2)^2}} = \frac{10}{\sqrt{5}} = 2\sqrt{5} \approx 4.47 \]

Check with areas: the shoelace formula gives area 15, and \(AB = \sqrt{6^2 + 3^2} = 3\sqrt{5}\), so \(h = \tfrac{2 \times 15}{3\sqrt{5}} = 2\sqrt{5}\). ✓

## Which method should I use?

| You know | Use |
|---|---|
| Area and base | \(h = 2A / b\) |
| A right triangle's legs | \(h = ab / c\) to the hypotenuse |
| An equilateral side \(s\) | \(h = \tfrac{\sqrt{3}}{2} s\) |
| An isosceles triangle's legs and base | \(h = \sqrt{a^2 - (b/2)^2}\) |
| All three sides | Heron's formula, then \(2A / b\) |
| Two sides and the angle between | \(h = a \sin C\) |
| Coordinates | Point-to-line distance |

## Common mistakes

- **Using a slanted side as the height.** The altitude must meet the base at 90°. In anything but a right triangle, a side is not a height.
- **Matching the wrong base and height.** Each altitude belongs to one specific base. \(h = 2A/b\) only works with the base the altitude is drawn to.
- **Forgetting obtuse triangles.** The altitude can land outside the triangle. Extend the base; the height is still measured to that line.
- **Thinking the altitude always halves the base.** That's only true for isosceles (to the base) and equilateral triangles.

## A short history

Heights of triangles go back to the very start of geometry. **Euclid** used perpendiculars throughout the *Elements*, and the formula now named after **Heron of Alexandria**, who proved it in the first century, finds a triangle's area from its sides alone. The fact that the three altitudes always meet at one point is so natural it seems obvious, yet it isn't stated in the *Elements* at all. You can ask [Euclid](/app/c/euclid) to prove it with you, or practise with [Hypatia](/app/c/hypatia), who taught geometry in Alexandria.

## Practise it with an AI tutor

> "Give me one triangle of each type (right, equilateral, isosceles, scalene) and ask me for an altitude. Let me pick the method before I calculate."

> "Draw an obtuse triangle and explain where its altitudes fall, then test me on it."

> "Walk me through Heron's formula for sides 8, 9 and 11, letting me do every step."

*Disclosure: Sippa publishes this guide and makes an AI tutor app.*
`,
  methodology:
    "Written from standard Euclidean geometry (OpenStax Contemporary Mathematics and Precalculus) and checked for accuracy. Every worked example was verified by calculation, including the area cross-checks.",
  faq: [
    {
      q: "How do you find the altitude of a triangle?",
      a: "If you know the area and the base, use h = 2A ÷ b. Otherwise find the area first (with Heron's formula, or ½ab sin C), or use the special formulas for right, equilateral and isosceles triangles.",
    },
    {
      q: "Is the altitude the same as the height?",
      a: "Yes. The altitude is the perpendicular segment from a vertex to the opposite side, and its length is the triangle's height for that base.",
    },
    {
      q: "What is the altitude of an equilateral triangle?",
      a: "h = (√3 ÷ 2) × s, where s is the side. For a side of 10, the altitude is 5√3 ≈ 8.66.",
    },
    {
      q: "How do you find the altitude to the hypotenuse?",
      a: "Multiply the two legs and divide by the hypotenuse: h = ab ÷ c. For legs 6 and 8 (hypotenuse 10), h = 48 ÷ 10 = 4.8.",
    },
    {
      q: "How many altitudes does a triangle have?",
      a: "Three, one from each vertex. The three lines always meet at one point, the orthocenter, which lies outside the triangle if it is obtuse.",
    },
    {
      q: "Can the altitude be outside the triangle?",
      a: "Yes, in an obtuse triangle. Two of its altitudes meet the extensions of the opposite sides, outside the triangle.",
    },
  ],
  sources: [
    { label: "Altitude (triangle) (Wikipedia)", url: "https://en.wikipedia.org/wiki/Altitude_(triangle)" },
    { label: "Heron's formula (Wikipedia)", url: "https://en.wikipedia.org/wiki/Heron%27s_formula" },
    { label: "OpenStax Precalculus 2e", url: "https://openstax.org/details/books/precalculus-2e" },
  ],
  related: ["what-is-trigonometry", "unit-circle-explained", "how-to-get-better-at-math"],
};
