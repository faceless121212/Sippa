import type { SubjectId } from "@/config/subjects";
import type { PlacementItem } from "./irt";

/**
 * Placement item bank: about a dozen multiple-choice items per subject, spread from easy
 * (b ≈ −2.3) to hard (b ≈ +2.4). The parameters are expert estimates to be recalibrated from
 * real responses later. Each item is written as the correct answer plus distractors (common
 * mistakes); the correct option's position is fixed per item by its id, so it varies across
 * items but is stable between requests. Numeric answers are checked by placement.test.ts.
 */

type Raw = {
  id: string;
  topic: string;
  stem: string;
  correct: string;
  wrong: string[];
  a: number;
  b: number;
};

const MATH: Raw[] = [
  {
    id: "m-fractions",
    topic: "fractions",
    stem: "What is \\(\\tfrac{1}{2} + \\tfrac{1}{3}\\)?",
    correct: "\\(\\tfrac{5}{6}\\)",
    wrong: ["\\(\\tfrac{2}{5}\\)", "\\(\\tfrac{1}{6}\\)", "\\(\\tfrac{2}{6}\\)"],
    a: 1.0,
    b: -2.3,
  },
  {
    id: "m-percent",
    topic: "percentages",
    stem: "What is 15% of 80?",
    correct: "12",
    wrong: ["8", "15", "20"],
    a: 1.1,
    b: -1.9,
  },
  {
    id: "m-linear",
    topic: "linear equations",
    stem: "Solve \\(3x + 5 = 20\\).",
    correct: "\\(x = 5\\)",
    wrong: ["\\(x = 3\\)", "\\(x = 15\\)", "\\(x = \\tfrac{25}{3}\\)"],
    a: 1.3,
    b: -1.4,
  },
  {
    id: "m-exponents",
    topic: "exponents",
    stem: "Simplify \\(x^3 \\cdot x^4\\).",
    correct: "\\(x^7\\)",
    wrong: ["\\(x^{12}\\)", "\\(2x^7\\)", "\\(x^{1}\\)"],
    a: 1.2,
    b: -0.9,
  },
  {
    id: "m-pythagoras",
    topic: "geometry",
    stem: "A right triangle has legs of length 6 and 8. How long is the hypotenuse?",
    correct: "10",
    wrong: ["12", "14", "\\(\\sqrt{48}\\)"],
    a: 1.3,
    b: -0.5,
  },
  {
    id: "m-quadratic",
    topic: "quadratics",
    stem: "What are the solutions of \\(x^2 - 5x + 6 = 0\\)?",
    correct: "\\(x = 2\\) and \\(x = 3\\)",
    wrong: ["\\(x = -2\\) and \\(x = -3\\)", "\\(x = 1\\) and \\(x = 6\\)", "\\(x = -1\\) and \\(x = 6\\)"],
    a: 1.5,
    b: -0.1,
  },
  {
    id: "m-log",
    topic: "logarithms",
    stem: "What is \\(\\log_2 32\\)?",
    correct: "5",
    wrong: ["4", "6", "16"],
    a: 1.4,
    b: 0.3,
  },
  {
    id: "m-dice",
    topic: "probability",
    stem: "Two fair six-sided dice are rolled. What is the probability that the total is 7?",
    correct: "\\(\\tfrac{1}{6}\\)",
    wrong: ["\\(\\tfrac{7}{36}\\)", "\\(\\tfrac{1}{12}\\)", "\\(\\tfrac{1}{36}\\)"],
    a: 1.3,
    b: 0.6,
  },
  {
    id: "m-series",
    topic: "sequences and series",
    stem: "What is \\(1 + \\tfrac{1}{2} + \\tfrac{1}{4} + \\tfrac{1}{8} + \\cdots\\), continued forever?",
    correct: "2",
    wrong: ["1", "\\(\\tfrac{3}{2}\\)", "It grows without limit"],
    a: 1.2,
    b: 0.9,
  },
  {
    id: "m-product-rule",
    topic: "derivatives",
    stem: "What is \\(\\dfrac{d}{dx}\\left(x^2 \\sin x\\right)\\)?",
    correct: "\\(2x\\sin x + x^2\\cos x\\)",
    wrong: ["\\(2x\\cos x\\)", "\\(x^2\\cos x\\)", "\\(2x\\sin x - x^2\\cos x\\)"],
    a: 1.6,
    b: 1.3,
  },
  {
    id: "m-integral",
    topic: "integrals",
    stem: "What is \\(\\displaystyle\\int_0^1 x^2\\,dx\\)?",
    correct: "\\(\\tfrac{1}{3}\\)",
    wrong: ["\\(\\tfrac{1}{2}\\)", "1", "\\(\\tfrac{2}{3}\\)"],
    a: 1.5,
    b: 1.6,
  },
  {
    id: "m-limit",
    topic: "limits",
    stem: "What is \\(\\displaystyle\\lim_{x \\to 0} \\frac{\\sin 3x}{x}\\)?",
    correct: "3",
    wrong: ["0", "1", "It does not exist"],
    a: 1.4,
    b: 2.0,
  },
  {
    id: "m-eigen",
    topic: "linear algebra",
    stem: "What are the eigenvalues of \\(\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\)?",
    correct: "1 and 3",
    wrong: ["2 and 2", "0 and 4", "−1 and 3"],
    a: 1.3,
    b: 2.4,
  },
];

const PHYSICS: Raw[] = [
  {
    id: "p-unit-force",
    topic: "units",
    stem: "What is the SI unit of force?",
    correct: "newton (N)",
    wrong: ["joule (J)", "watt (W)", "pascal (Pa)"],
    a: 1.0,
    b: -2.3,
  },
  {
    id: "p-speed",
    topic: "kinematics",
    stem: "A car travels 120 km in 2 hours. What is its average speed?",
    correct: "60 km/h",
    wrong: ["240 km/h", "120 km/h", "30 km/h"],
    a: 1.1,
    b: -1.8,
  },
  {
    id: "p-newton2",
    topic: "forces",
    stem: "What net force accelerates a 2 kg mass at \\(3\\ \\text{m/s}^2\\)?",
    correct: "6 N",
    wrong: ["1.5 N", "5 N", "0.67 N"],
    a: 1.3,
    b: -1.2,
  },
  {
    id: "p-ohm",
    topic: "circuits",
    stem: "A 12 V battery is connected across a 4 Ω resistor. What current flows?",
    correct: "3 A",
    wrong: ["48 A", "0.33 A", "16 A"],
    a: 1.3,
    b: -0.8,
  },
  {
    id: "p-ke",
    topic: "energy",
    stem: "What is the kinetic energy of a 2 kg ball moving at 3 m/s?",
    correct: "9 J",
    wrong: ["6 J", "18 J", "3 J"],
    a: 1.4,
    b: -0.3,
  },
  {
    id: "p-wave",
    topic: "waves",
    stem: "A wave has frequency 5 Hz and wavelength 2 m. How fast does it travel?",
    correct: "10 m/s",
    wrong: ["2.5 m/s", "0.4 m/s", "7 m/s"],
    a: 1.3,
    b: 0.1,
  },
  {
    id: "p-freefall",
    topic: "kinematics",
    stem: "A stone is dropped from rest. Ignoring air resistance, with \\(g = 9.8\\ \\text{m/s}^2\\), how far does it fall in 2 s?",
    correct: "19.6 m",
    wrong: ["9.8 m", "39.2 m", "4.9 m"],
    a: 1.5,
    b: 0.5,
  },
  {
    id: "p-momentum",
    topic: "momentum",
    stem: "A 1 kg cart moving at 4 m/s hits a stationary 3 kg cart and they stick together. How fast do they move afterwards?",
    correct: "1 m/s",
    wrong: ["4 m/s", "1.33 m/s", "3 m/s"],
    a: 1.5,
    b: 0.8,
  },
  {
    id: "p-heat",
    topic: "thermodynamics",
    stem: "How much energy heats 2 kg of water by 10 °C? Take \\(c = 4200\\ \\text{J/(kg·K)}\\).",
    correct: "84,000 J",
    wrong: ["42,000 J", "8,400 J", "21,000 J"],
    a: 1.3,
    b: 1.0,
  },
  {
    id: "p-inverse-square",
    topic: "gravity",
    stem: "If your distance from Earth's centre doubles, the gravitational force on you becomes…",
    correct: "one quarter as large",
    wrong: ["half as large", "twice as large", "unchanged"],
    a: 1.4,
    b: 1.4,
  },
  {
    id: "p-photon",
    topic: "modern physics",
    stem: "Photon energy is \\(E = hf\\). If a photon's wavelength is halved, its energy…",
    correct: "doubles",
    wrong: ["halves", "quadruples", "stays the same"],
    a: 1.4,
    b: 1.8,
  },
  {
    id: "p-lorentz",
    topic: "electromagnetism",
    stem: "A charged particle moves parallel to a uniform magnetic field. The magnetic force on it is…",
    correct: "zero",
    wrong: ["at its maximum", "along its velocity", "opposite to its velocity"],
    a: 1.3,
    b: 2.1,
  },
  {
    id: "p-capacitor",
    topic: "circuits",
    stem: "A 10 µF capacitor is charged to 100 V. How much energy does it store?",
    correct: "0.05 J",
    wrong: ["0.1 J", "1 mJ", "500 J"],
    a: 1.4,
    b: 2.4,
  },
];

const CHEMISTRY: Raw[] = [
  {
    id: "c-atomic-number",
    topic: "atomic structure",
    stem: "An element's atomic number is the number of…",
    correct: "protons in its nucleus",
    wrong: ["neutrons in its nucleus", "protons plus neutrons", "electron shells"],
    a: 1.0,
    b: -2.3,
  },
  {
    id: "c-symbol",
    topic: "periodic table",
    stem: "Which element has the symbol Na?",
    correct: "sodium",
    wrong: ["nitrogen", "neon", "nickel"],
    a: 1.0,
    b: -1.8,
  },
  {
    id: "c-nacl",
    topic: "bonding",
    stem: "What type of bonding holds sodium chloride (NaCl) together?",
    correct: "ionic",
    wrong: ["covalent", "metallic", "hydrogen bonding"],
    a: 1.2,
    b: -1.2,
  },
  {
    id: "c-molar-mass",
    topic: "moles",
    stem: "What is the molar mass of water, \\(\\mathrm{H_2O}\\)? (H = 1, O = 16)",
    correct: "18 g/mol",
    wrong: ["17 g/mol", "16 g/mol", "34 g/mol"],
    a: 1.3,
    b: -0.7,
  },
  {
    id: "c-ph3",
    topic: "acids and bases",
    stem: "A solution has pH 3. It is…",
    correct: "acidic",
    wrong: ["neutral", "basic (alkaline)"],
    a: 1.2,
    b: -0.3,
  },
  {
    id: "c-balance",
    topic: "chemical equations",
    stem: "Balance \\(\\_\\,\\mathrm{H_2} + \\_\\,\\mathrm{O_2} \\to \\_\\,\\mathrm{H_2O}\\). The coefficients are…",
    correct: "2, 1, 2",
    wrong: ["1, 1, 1", "1, 2, 2", "2, 2, 1"],
    a: 1.4,
    b: 0.1,
  },
  {
    id: "c-moles-co2",
    topic: "stoichiometry",
    stem: "How many moles are in 88 g of \\(\\mathrm{CO_2}\\)? (C = 12, O = 16)",
    correct: "2 mol",
    wrong: ["1 mol", "4 mol", "0.5 mol"],
    a: 1.5,
    b: 0.5,
  },
  {
    id: "c-boyle",
    topic: "gas laws",
    stem: "At constant temperature, a gas at 2 atm occupies 6 L. What volume does it occupy at 3 atm?",
    correct: "4 L",
    wrong: ["9 L", "3 L", "12 L"],
    a: 1.4,
    b: 0.8,
  },
  {
    id: "c-ph-hcl",
    topic: "acids and bases",
    stem: "What is the pH of 0.01 M HCl, a strong acid?",
    correct: "2",
    wrong: ["1", "0.01", "12"],
    a: 1.5,
    b: 1.2,
  },
  {
    id: "c-redox",
    topic: "redox",
    stem: "In \\(\\mathrm{Zn + Cu^{2+} \\to Zn^{2+} + Cu}\\), which species is oxidised?",
    correct: "Zn",
    wrong: ["\\(\\mathrm{Cu^{2+}}\\)", "\\(\\mathrm{Zn^{2+}}\\)", "Cu"],
    a: 1.4,
    b: 1.5,
  },
  {
    id: "c-le-chatelier",
    topic: "equilibrium",
    stem: "For an exothermic reaction at equilibrium, raising the temperature…",
    correct: "shifts the equilibrium towards the reactants",
    wrong: [
      "shifts the equilibrium towards the products",
      "has no effect on the equilibrium",
      "increases the equilibrium constant",
    ],
    a: 1.4,
    b: 1.9,
  },
  {
    id: "c-sp",
    topic: "organic chemistry",
    stem: "What is the hybridisation of each carbon atom in ethyne, \\(\\mathrm{C_2H_2}\\)?",
    correct: "sp",
    wrong: ["sp²", "sp³", "sp³d"],
    a: 1.3,
    b: 2.1,
  },
  {
    id: "c-gibbs",
    topic: "thermochemistry",
    stem: "A reaction has \\(\\Delta H = +50\\ \\text{kJ/mol}\\) and \\(\\Delta S = +200\\ \\text{J/(mol·K)}\\). Above what temperature is it spontaneous (\\(\\Delta G = \\Delta H - T\\Delta S < 0\\))?",
    correct: "250 K",
    wrong: ["0.25 K", "4 K", "25 K"],
    a: 1.5,
    b: 2.4,
  },
];

const CS: Raw[] = [
  {
    id: "s-binary",
    topic: "binary",
    stem: "What is the binary number 101 in decimal?",
    correct: "5",
    wrong: ["3", "6", "101"],
    a: 1.0,
    b: -2.2,
  },
  {
    id: "s-and",
    topic: "boolean logic",
    stem: "What is `TRUE AND FALSE`?",
    correct: "FALSE",
    wrong: ["TRUE", "It depends on the language"],
    a: 1.0,
    b: -1.7,
  },
  {
    id: "s-loop",
    topic: "loops",
    stem: "How many lines does this Python print?\n```python\nfor i in range(3):\n    print(i)\n```",
    correct: "3",
    wrong: ["2", "4", "0"],
    a: 1.2,
    b: -1.2,
  },
  {
    id: "s-assign",
    topic: "variables",
    stem: "After running `x = 5` and then `x = x + 2`, what is `x`?",
    correct: "7",
    wrong: ["5", "2", "52"],
    a: 1.1,
    b: -0.7,
  },
  {
    id: "s-stack",
    topic: "data structures",
    stem: "Which data structure is last-in, first-out (LIFO)?",
    correct: "stack",
    wrong: ["queue", "linked list", "hash table"],
    a: 1.3,
    b: -0.3,
  },
  {
    id: "s-binsearch",
    topic: "big-o notation",
    stem: "Roughly how many steps does binary search take on a sorted list of \\(n\\) items in the worst case?",
    correct: "\\(O(\\log n)\\)",
    wrong: ["\\(O(n)\\)", "\\(O(1)\\)", "\\(O(n \\log n)\\)"],
    a: 1.4,
    b: 0.2,
  },
  {
    id: "s-hex",
    topic: "binary",
    stem: "What is hexadecimal FF in decimal?",
    correct: "255",
    wrong: ["256", "15", "240"],
    a: 1.3,
    b: 0.5,
  },
  {
    id: "s-recursion",
    topic: "recursion",
    stem: "Given\n```python\ndef f(n):\n    return 1 if n <= 1 else n * f(n - 1)\n```\nwhat is `f(4)`?",
    correct: "24",
    wrong: ["10", "16", "4"],
    a: 1.5,
    b: 0.9,
  },
  {
    id: "s-hash",
    topic: "data structures",
    stem: "What is the average-case time to look up a key in a hash table?",
    correct: "\\(O(1)\\)",
    wrong: ["\\(O(\\log n)\\)", "\\(O(n)\\)", "\\(O(n^2)\\)"],
    a: 1.3,
    b: 1.1,
  },
  {
    id: "s-quicksort",
    topic: "sorting",
    stem: "What is the worst-case time complexity of quicksort?",
    correct: "\\(O(n^2)\\)",
    wrong: ["\\(O(n \\log n)\\)", "\\(O(n)\\)", "\\(O(\\log n)\\)"],
    a: 1.5,
    b: 1.4,
  },
  {
    id: "s-dijkstra",
    topic: "graphs",
    stem: "Which algorithm finds shortest paths from one source in a graph with non-negative edge weights?",
    correct: "Dijkstra's algorithm",
    wrong: ["depth-first search", "Kruskal's algorithm", "bubble sort"],
    a: 1.3,
    b: 1.7,
  },
  {
    id: "s-complete-graph",
    topic: "graphs",
    stem: "How many edges does a complete graph on 6 vertices have?",
    correct: "15",
    wrong: ["30", "12", "36"],
    a: 1.4,
    b: 2.0,
  },
  {
    id: "s-twos-complement",
    topic: "binary",
    stem: "As an 8-bit two's-complement signed integer, what does the bit pattern 11111111 represent?",
    correct: "−1",
    wrong: ["255", "−127", "−128"],
    a: 1.4,
    b: 2.4,
  },
];

/** Stable pseudo-random position for the correct option, from the item id. */
function slot(id: string, n: number): number {
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return (h >>> 0) % n;
}

function build(subject: SubjectId, raws: Raw[]): PlacementItem[] {
  return raws.map((r) => {
    const n = r.wrong.length + 1;
    const answer = slot(r.id, n);
    const options = [...r.wrong];
    options.splice(answer, 0, r.correct);
    return { id: r.id, subject, topic: r.topic, stem: r.stem, options, answer, a: r.a, b: r.b };
  });
}

export const PLACEMENT_ITEMS: PlacementItem[] = [
  ...build("math", MATH),
  ...build("physics", PHYSICS),
  ...build("chemistry", CHEMISTRY),
  ...build("cs", CS),
];

export const ITEM_BY_ID: ReadonlyMap<string, PlacementItem> = new Map(PLACEMENT_ITEMS.map((i) => [i.id, i]));
