import { describe, expect, it } from "vitest";
import { subjects } from "@/config/subjects";
import { normalizeTopic, START_MASTERY } from "@/lib/tutor/learner-model";
import { calculate } from "@/lib/tutor/tools";
import {
  estimate,
  information,
  levelOf,
  MAX_ITEMS,
  nextItem,
  probability,
  shouldStop,
  topicSeeds,
  toPublic,
  type PlacementItem,
  type Response,
} from "./irt";
import { ITEM_BY_ID, PLACEMENT_ITEMS } from "./items";

const correctText = (id: string) => {
  const i = ITEM_BY_ID.get(id)!;
  return i.options[i.answer];
};

describe("item bank", () => {
  it("has 12+ well-formed items per subject spread across difficulty", () => {
    for (const s of subjects) {
      const items = PLACEMENT_ITEMS.filter((i) => i.subject === s.id);
      expect(items.length, s.id).toBeGreaterThanOrEqual(12);
      const bs = items.map((i) => i.b);
      expect(Math.min(...bs)).toBeLessThanOrEqual(-2);
      expect(Math.max(...bs)).toBeGreaterThanOrEqual(2);
      // At least 4 distinct difficulty bands of one logit.
      expect(new Set(bs.map((b) => Math.floor(b))).size).toBeGreaterThanOrEqual(4);
    }
  });
  it("has unique ids, valid parameters, distinct options and a valid answer", () => {
    expect(ITEM_BY_ID.size).toBe(PLACEMENT_ITEMS.length);
    for (const i of PLACEMENT_ITEMS) {
      expect(i.a, i.id).toBeGreaterThanOrEqual(0.8);
      expect(i.a, i.id).toBeLessThanOrEqual(2);
      expect(Math.abs(i.b), i.id).toBeLessThanOrEqual(2.5);
      expect(i.options.length, i.id).toBeGreaterThanOrEqual(2);
      expect(new Set(i.options).size, i.id).toBe(i.options.length);
      expect(i.answer, i.id).toBeLessThan(i.options.length);
      expect(i.topic, i.id).toBe(normalizeTopic(i.topic));
    }
  });
  it("varies the position of the correct option", () => {
    expect(new Set(PLACEMENT_ITEMS.map((i) => i.answer)).size).toBeGreaterThanOrEqual(3);
  });
  it("never exposes the answer or parameters publicly", () => {
    const pub = toPublic(PLACEMENT_ITEMS[0]) as Record<string, unknown>;
    expect(pub).not.toHaveProperty("answer");
    expect(pub).not.toHaveProperty("a");
    expect(pub).not.toHaveProperty("b");
  });
});

// Every numeric answer, recomputed with the tutor's calculator.
const NUMERIC: Record<string, string> = {
  "m-percent": "0.15 * 80",
  "m-pythagoras": "sqrt(6^2 + 8^2)",
  "m-log": "log(32, 2)",
  "m-series": "1 / (1 - 1/2)",
  "m-dice": "6 / 36",
  "m-integral": "1/3",
  "p-speed": "120 / 2",
  "p-newton2": "2 * 3",
  "p-ohm": "12 / 4",
  "p-ke": "0.5 * 2 * 3^2",
  "p-wave": "5 * 2",
  "p-freefall": "0.5 * 9.8 * 2^2",
  "p-momentum": "(1 * 4) / (1 + 3)",
  "p-heat": "2 * 4200 * 10",
  "p-capacitor": "0.5 * 10e-6 * 100^2",
  "c-molar-mass": "2 * 1 + 16",
  "c-moles-co2": "88 / (12 + 2 * 16)",
  "c-boyle": "2 * 6 / 3",
  "c-ph-hcl": "-log10(0.01)",
  "c-gibbs": "50000 / 200",
  "s-binary": "1*4 + 0*2 + 1",
  "s-hex": "15 * 16 + 15",
  "s-recursion": "4 * 3 * 2 * 1",
  "s-complete-graph": "6 * 5 / 2",
  "s-assign": "5 + 2",
};
const value = (text: string) => {
  const frac = /\\tfrac\{(\d+)\}\{(\d+)\}/.exec(text);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  return Number(
    text
      .replace(/[,\\()]/g, "")
      .replace(/^[^\d.-]*/, "")
      .split(" ")[0],
  );
};

describe("answer key", () => {
  it.each(Object.entries(NUMERIC))("%s matches the calculator", (id, expr) => {
    const r = calculate({ expression: expr });
    expect(r.isError).toBeFalsy();
    expect(value(correctText(id))).toBeCloseTo(Number(r.content), 6);
  });
  it("checks the symbolic answers", () => {
    expect(calculate({ expression: "x^2 * sin(x)", mode: "derivative" }).content).toBe(
      "2 * x * sin(x) + x ^ 2 * cos(x)",
    );
    expect(calculate({ expression: "eigs([2,1;1,2]).values" }).content).toBe("[1, 3]");
    expect(correctText("m-eigen")).toBe("1 and 3");
    expect(correctText("m-quadratic")).toContain("x = 2");
    expect(calculate({ expression: "2^2 - 5*2 + 6" }).content).toBe("0");
    expect(calculate({ expression: "3^2 - 5*3 + 6" }).content).toBe("0");
    expect(correctText("m-fractions")).toContain("5}{6");
    expect(correctText("s-twos-complement")).toBe("−1");
    expect(correctText("c-balance")).toBe("2, 1, 2");
  });
});

describe("2PL model", () => {
  const item = { a: 1.5, b: 0.5 };
  it("gives 50% at θ = b and rises with ability", () => {
    expect(probability(0.5, item)).toBeCloseTo(0.5);
    expect(probability(2, item)).toBeGreaterThan(probability(0, item));
  });
  it("puts maximum information at θ = b, equal to a²/4", () => {
    expect(information(0.5, item)).toBeCloseTo(1.5 ** 2 / 4);
    expect(information(0.5, item)).toBeGreaterThan(information(1.5, item));
  });
});

describe("EAP estimate", () => {
  it("is the prior (0, ~1) with no responses", () => {
    const e = estimate([], ITEM_BY_ID);
    expect(e.theta).toBeCloseTo(0, 5);
    expect(e.se).toBeCloseTo(1, 1);
  });
  it("moves up after right answers, down after wrong ones, and narrows", () => {
    const up = estimate([{ id: "m-quadratic", correct: true }], ITEM_BY_ID);
    const down = estimate([{ id: "m-quadratic", correct: false }], ITEM_BY_ID);
    expect(up.theta).toBeGreaterThan(0);
    expect(down.theta).toBeLessThan(0);
    expect(up.se).toBeLessThan(1);
  });
  it("ignores unknown item ids", () => {
    expect(estimate([{ id: "nope", correct: true }], ITEM_BY_ID).theta).toBeCloseTo(0, 5);
  });
});

describe("item selection and stopping", () => {
  it("picks the most informative unseen item in the subject", () => {
    const first = nextItem(0, "math", new Set(), PLACEMENT_ITEMS)!;
    expect(first.subject).toBe("math");
    expect(Math.abs(first.b)).toBeLessThan(0.7);
    const hard = nextItem(2.2, "physics", new Set(), PLACEMENT_ITEMS)!;
    expect(hard.b).toBeGreaterThan(1.5);
    const seen = new Set([first.id]);
    expect(nextItem(0, "math", seen, PLACEMENT_ITEMS)!.id).not.toBe(first.id);
  });
  it("returns null when the subject is exhausted", () => {
    const all = new Set(PLACEMENT_ITEMS.filter((i) => i.subject === "cs").map((i) => i.id));
    expect(nextItem(0, "cs", all, PLACEMENT_ITEMS)).toBeNull();
  });
  it("stops at the SE target (after the minimum), the item cap, or an empty bank", () => {
    expect(shouldStop(3, 0.3, 10)).toBe(false);
    expect(shouldStop(5, 0.4, 10)).toBe(true);
    expect(shouldStop(5, 0.6, 10)).toBe(false);
    expect(shouldStop(MAX_ITEMS, 0.9, 10)).toBe(true);
    expect(shouldStop(2, 0.9, 0)).toBe(true);
  });
});

/** Seeded PRNG so the simulation is deterministic. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 2 ** 32;
    return seed / 2 ** 32;
  };
}

function simulate(trueTheta: number, subject: PlacementItem["subject"], rand: () => number) {
  const responses: Response[] = [];
  const seen = new Set<string>();
  let est = estimate([], ITEM_BY_ID);
  for (;;) {
    const remaining = PLACEMENT_ITEMS.filter((i) => i.subject === subject && !seen.has(i.id)).length;
    if (shouldStop(responses.length, est.se, remaining)) break;
    const item = nextItem(est.theta, subject, seen, PLACEMENT_ITEMS)!;
    seen.add(item.id);
    responses.push({ id: item.id, correct: rand() < probability(trueTheta, item) });
    est = estimate(responses, ITEM_BY_ID);
  }
  return { ...est, responses };
}

describe("simulated learners", () => {
  it("recovers ability within a short test (mean abs error < 0.75 over 400 runs)", () => {
    const rand = rng(42);
    let err = 0;
    let n = 0;
    for (const trueTheta of [-2, -1, 0, 1, 2]) {
      for (const s of subjects) {
        for (let k = 0; k < 20; k++) {
          const r = simulate(trueTheta, s.id, rand);
          expect(r.responses.length).toBeLessThanOrEqual(MAX_ITEMS);
          err += Math.abs(r.theta - trueTheta);
          n++;
        }
      }
    }
    expect(err / n).toBeLessThan(0.75);
  });
  it("orders learners correctly on average", () => {
    const rand = rng(7);
    const mean = (t: number) =>
      Array.from({ length: 60 }, () => simulate(t, "math", rand).theta).reduce((a, b) => a + b) / 60;
    expect(mean(-1.5)).toBeLessThan(mean(0));
    expect(mean(0)).toBeLessThan(mean(1.5));
  });
});

describe("topic seeds and level", () => {
  it("puts right answers above START_MASTERY and wrong ones below", () => {
    const responses: Response[] = [
      { id: "m-linear", correct: true },
      { id: "m-integral", correct: false },
      { id: "m-quadratic", correct: true },
    ];
    const { theta } = estimate(responses, ITEM_BY_ID);
    const seeds = topicSeeds(theta, responses, ITEM_BY_ID);
    const by = Object.fromEntries(seeds.map((s) => [s.topic, s]));
    expect(by["linear equations"].mastery).toBeGreaterThan(START_MASTERY);
    expect(by["quadratics"].mastery).toBeGreaterThan(START_MASTERY);
    expect(by["integrals"].mastery).toBeLessThan(START_MASTERY);
    for (const s of seeds) expect(s.mastery).toBeGreaterThanOrEqual(5);
  });
  it("maps θ to a level", () => {
    expect(levelOf(-1)).toBe("beginner");
    expect(levelOf(0)).toBe("intermediate");
    expect(levelOf(1.2)).toBe("advanced");
  });
});
