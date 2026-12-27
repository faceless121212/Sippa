import type { FormulaSheet } from "./types";

export const geometry: FormulaSheet = {
  slug: "geometry-formula-sheet",
  title: "Geometry Formula Sheet (Free PDF, Every Formula Explained)",
  seoTitle: "Geometry Formula Sheet: Free PDF, Every Formula Explained",
  description:
    "Every high school geometry formula in one free PDF: area, perimeter, volume, surface area, triangles, circles, coordinates and trig, each explained.",
  exam: "Geometry",
  board: "High school geometry · US and UK",
  reference: true,
  keyword: "geometry formula sheet",
  keywords: [
    "geometry formulas",
    "geometry cheat sheet",
    "area and volume formulas",
    "surface area formulas",
    "geometry reference sheet",
  ],
  updated: "2026-12-27",
  dek: "Area, perimeter, volume, surface area, triangles, circles, coordinate geometry and trigonometry: every formula from a high school geometry course on one page, with what each symbol means and when to use it.",
  tutor: { id: "euclid", name: "Euclid of Alexandria" },
  sections: [
    {
      title: "Area and perimeter",
      formulas: [
        {
          name: "Rectangle",
          tex: String.raw`A = \ell w,\qquad P = 2\ell + 2w`,
          use: "Floors, walls, any four right-angled corners.",
          given: false,
        },
        {
          name: "Square",
          tex: String.raw`A = s^2,\qquad P = 4s`,
          use: "Squares; side length from an area.",
          given: false,
        },
        {
          name: "Triangle",
          tex: String.raw`A = \tfrac12 bh`,
          vars: "h is perpendicular to the base b",
          use: "Any triangle with a known base and height.",
          given: false,
        },
        {
          name: "Triangle from two sides and the angle between",
          tex: String.raw`A = \tfrac12 ab\sin C`,
          use: "Area when you don't know the height.",
          given: true,
        },
        {
          name: "Heron's formula",
          tex: String.raw`A = \sqrt{s(s-a)(s-b)(s-c)},\qquad s = \frac{a+b+c}{2}`,
          use: "Area from three side lengths only.",
          given: true,
        },
        {
          name: "Parallelogram",
          tex: String.raw`A = bh`,
          use: "Slanted rectangles: use the perpendicular height, not the slanted side.",
          given: false,
        },
        {
          name: "Trapezoid (trapezium)",
          tex: String.raw`A = \tfrac12 (a + b)h`,
          vars: "a, b = parallel sides",
          use: "Four-sided shapes with one pair of parallel sides.",
          given: false,
        },
        {
          name: "Rhombus and kite",
          tex: String.raw`A = \tfrac12 d_1 d_2`,
          vars: "d₁, d₂ = diagonals",
          use: "Shapes whose diagonals cross at right angles.",
          given: true,
        },
        {
          name: "Regular polygon",
          tex: String.raw`A = \tfrac12 a P`,
          vars: "a = apothem (centre to midpoint of a side), P = perimeter",
          use: "Hexagons, octagons and other regular shapes.",
          given: true,
        },
      ],
    },
    {
      title: "Circles",
      formulas: [
        {
          name: "Circumference",
          tex: String.raw`C = 2\pi r = \pi d`,
          use: "Distance around a circle.",
          given: false,
        },
        {
          name: "Area of a circle",
          tex: String.raw`A = \pi r^2`,
          use: "Area inside a circle.",
          given: false,
        },
        {
          name: "Arc length",
          tex: String.raw`s = \frac{\theta}{360^\circ}\cdot 2\pi r = r\theta \;(\theta\text{ in radians})`,
          use: "Length of part of the circumference.",
          given: false,
        },
        {
          name: "Area of a sector",
          tex: String.raw`A = \frac{\theta}{360^\circ}\cdot \pi r^2 = \tfrac12 r^2\theta \;(\theta\text{ in radians})`,
          use: "Area of a pizza slice of a circle.",
          given: false,
        },
        {
          name: "Radians and degrees",
          tex: String.raw`180^\circ = \pi \text{ radians}`,
          use: "Converting angle units.",
          given: false,
        },
        {
          name: "Inscribed angle",
          tex: String.raw`\angle_{\text{inscribed}} = \tfrac12 \angle_{\text{central}}`,
          use: "Angles at the circumference standing on the same arc as a central angle.",
          given: false,
        },
        {
          name: "Equation of a circle",
          tex: String.raw`(x - h)^2 + (y - k)^2 = r^2`,
          vars: "centre (h, k), radius r",
          use: "Circles on the coordinate plane.",
          given: false,
        },
      ],
    },
    {
      title: "Volume and surface area",
      formulas: [
        {
          name: "Prism (any cross-section)",
          tex: String.raw`V = Bh`,
          vars: "B = area of the base (cross-section), h = height or length",
          use: "Cuboids, triangular prisms, cylinders: base area times height.",
          given: false,
        },
        {
          name: "Rectangular prism surface area",
          tex: String.raw`SA = 2(\ell w + \ell h + wh)`,
          use: "Wrapping or painting a box.",
          given: true,
        },
        {
          name: "Cylinder",
          tex: String.raw`V = \pi r^2 h,\qquad SA = 2\pi r^2 + 2\pi r h`,
          use: "Cans and pipes; the curved part unrolls into a rectangle 2πr by h.",
          given: true,
        },
        {
          name: "Pyramid",
          tex: String.raw`V = \tfrac13 Bh`,
          use: "A third of the prism with the same base and height.",
          given: true,
        },
        {
          name: "Cone",
          tex: String.raw`V = \tfrac13 \pi r^2 h,\qquad SA = \pi r^2 + \pi r \ell`,
          vars: "ℓ = slant height",
          use: "Cones; the curved surface alone is πrℓ.",
          given: true,
        },
        {
          name: "Sphere",
          tex: String.raw`V = \tfrac43 \pi r^3,\qquad SA = 4\pi r^2`,
          use: "Balls, domes (halve for a hemisphere).",
          given: true,
        },
        {
          name: "Scale factor for area and volume",
          tex: String.raw`\text{length} \times k,\quad \text{area} \times k^2,\quad \text{volume} \times k^3`,
          use: "Similar solids and enlargements.",
          given: false,
        },
      ],
    },
    {
      title: "Triangles and polygons",
      formulas: [
        {
          name: "Pythagorean theorem",
          tex: String.raw`a^2 + b^2 = c^2`,
          vars: "c = hypotenuse",
          use: "Any right triangle.",
          given: false,
        },
        {
          name: "Special right triangles",
          tex: String.raw`\begin{gathered} 45\text{-}45\text{-}90:\; s,\, s,\, s\sqrt2 \\ 30\text{-}60\text{-}90:\; x,\, x\sqrt3,\, 2x \end{gathered}`,
          use: "Exact side lengths without a calculator.",
          given: false,
        },
        {
          name: "Angle sum of a triangle",
          tex: String.raw`\angle A + \angle B + \angle C = 180^\circ`,
          use: "Missing angles.",
          given: false,
        },
        {
          name: "Exterior angle of a triangle",
          tex: String.raw`\angle_{\text{ext}} = \angle_1 + \angle_2`,
          vars: "the two interior angles not next to it",
          use: "Angle chasing in diagrams.",
          given: true,
        },
        {
          name: "Interior angles of a polygon",
          tex: String.raw`\begin{gathered} S = (n - 2)\times 180^\circ \\ \text{each (regular)} = \frac{(n-2)\,180^\circ}{n} \end{gathered}`,
          use: "Angle sums and regular polygon angles.",
          given: false,
        },
        {
          name: "Exterior angles of a polygon",
          tex: String.raw`\sum \angle_{\text{ext}} = 360^\circ,\qquad \text{each (regular)} = \frac{360^\circ}{n}`,
          use: "Finding the number of sides from one angle.",
          given: false,
        },
        {
          name: "Triangle inequality",
          tex: String.raw`a + b > c`,
          use: "Checking whether three lengths can form a triangle.",
          given: false,
        },
      ],
    },
    {
      title: "Coordinate geometry",
      formulas: [
        {
          name: "Distance formula",
          tex: String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`,
          use: "Length of a segment; Pythagoras on a grid.",
          given: false,
        },
        {
          name: "Midpoint formula",
          tex: String.raw`M = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)`,
          use: "Centre of a segment.",
          given: false,
        },
        {
          name: "Slope",
          tex: String.raw`m = \frac{y_2 - y_1}{x_2 - x_1}`,
          use: "Steepness; parallel lines share it, perpendicular slopes multiply to −1.",
          given: false,
        },
        {
          name: "Partitioning a segment",
          tex: String.raw`\begin{gathered} x = x_1 + \tfrac{a}{a+b}(x_2 - x_1) \\ y = y_1 + \tfrac{a}{a+b}(y_2 - y_1) \end{gathered}`,
          vars: "point dividing the segment in the ratio a : b from (x₁, y₁)",
          use: "Points that split a segment in a given ratio.",
          given: true,
        },
      ],
    },
    {
      title: "Trigonometry",
      formulas: [
        {
          name: "Trig ratios (SOH CAH TOA)",
          tex: String.raw`\sin A = \frac{\text{opp}}{\text{hyp}},\quad \cos A = \frac{\text{adj}}{\text{hyp}},\quad \tan A = \frac{\text{opp}}{\text{adj}}`,
          use: "Sides and angles of right triangles.",
          given: false,
        },
        {
          name: "Law of sines (sine rule)",
          tex: String.raw`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}`,
          use: "Any triangle with a side and its opposite angle known.",
          given: true,
        },
        {
          name: "Law of cosines (cosine rule)",
          tex: String.raw`c^2 = a^2 + b^2 - 2ab\cos C`,
          use: "Any triangle with two sides and the angle between, or all three sides.",
          given: true,
        },
        {
          name: "Cofunction identity",
          tex: String.raw`\sin\theta = \cos(90^\circ - \theta)`,
          use: "The two acute angles of a right triangle swap sine and cosine.",
          given: true,
        },
      ],
    },
  ],
  tips: [
    "Draw and label the diagram first; most geometry mistakes are a height or radius read from the wrong place.",
    "Keep π in your answer until the last step, then round once.",
    "Check units: lengths in cm, areas in cm², volumes in cm³.",
    "For composite shapes, split into pieces you know, then add or subtract.",
  ],
  faq: [
    {
      q: "What formulas do you need for high school geometry?",
      a: "Area and perimeter of plane shapes, circle formulas (circumference, area, arcs, sectors), volume and surface area of prisms, cylinders, pyramids, cones and spheres, the Pythagorean theorem, angle facts, the distance and midpoint formulas, and right-triangle trigonometry.",
    },
    {
      q: "What do 'Memorize' and 'Look it up' mean here?",
      a: "There is no single geometry exam, so 'Memorize' marks the core formulas every geometry course expects you to know by heart, and 'Look it up' marks ones you'd normally find on a reference sheet or work out when needed. State tests and the SAT print their own reference sheets with a different set.",
    },
    {
      q: "Is this an official reference sheet?",
      a: "No. It's our own compilation of standard geometry formulas with explanations. If you're taking a specific test, check that test's official reference sheet before exam day.",
    },
    {
      q: "What's the difference between volume and surface area?",
      a: "Volume is the space inside a solid, measured in cubic units. Surface area is the total area of its outside faces, measured in square units.",
    },
    {
      q: "How do I remember which volume formulas have one third?",
      a: "Pointed solids (pyramids and cones) hold exactly one third of the prism or cylinder with the same base and height. Everything with a constant cross-section is base times height.",
    },
  ],
  relatedGuides: [
    "what-is-pi",
    "what-is-trigonometry",
    "unit-circle-explained",
    "pascals-triangle",
    "famous-mathematicians",
    "how-to-get-better-at-math",
  ],
};
