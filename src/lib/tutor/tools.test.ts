import { describe, expect, it } from "vitest";
import { findConstant, findElement, groupPeriod } from "./constants";
import { calculate, describeToolEvent, lookupConstant, runTutorTool, TUTOR_TOOLS } from "./tools";

describe("calculate", () => {
  it("evaluates arithmetic exactly enough", () => {
    expect(calculate({ expression: "0.1 + 0.2" })).toEqual({ content: "0.3" });
    expect(calculate({ expression: "sqrt(2)^2" })).toEqual({ content: "2" });
    expect(calculate({ expression: "det([1,2;3,4])" })).toEqual({ content: "-2" });
    expect(calculate({ expression: "log(8, 2)" })).toEqual({ content: "3" });
  });

  it("converts units", () => {
    expect(calculate({ expression: "9.81 m/s^2 * 3 s to km/h" }).content).toBe("105.948 km / h");
    expect(calculate({ expression: "5 cm to inch" }).content).toBe("1.968503937 inch");
  });

  it("simplifies and differentiates", () => {
    expect(calculate({ expression: "2x + 3x", mode: "simplify" }).content).toBe("5 * x");
    expect(calculate({ expression: "x^3 + sin(x)", mode: "derivative" }).content).toBe("3 * x ^ 2 + cos(x)");
    expect(calculate({ expression: "t^2", mode: "derivative", variable: "t" }).content).toBe("2 * t");
  });

  it.each([
    "import({a: 1})",
    "createUnit('foo')",
    "evaluate('1+1')",
    "parse('x')",
    "ones(10000, 10000)",
    "range(1, 1e9)",
  ])("refuses unsafe function %s", (expression) => {
    const r = calculate({ expression });
    expect(r.isError).toBe(true);
    expect(r.content).toMatch(/not available/);
  });

  it("rejects bad input instead of throwing", () => {
    expect(calculate({}).isError).toBe(true);
    expect(calculate({ expression: "x".repeat(301) }).isError).toBe(true);
    expect(calculate({ expression: "1 +" }).isError).toBe(true);
    expect(calculate({ expression: "f(x) = x^2" }).isError).toBe(true);
    expect(calculate({ expression: "x", mode: "derivative", variable: "1; drop" }).isError).toBe(true);
  });
});

describe("lookup_constant", () => {
  it("finds constants by name, alias and case-sensitive symbol", () => {
    expect(lookupConstant({ name: "speed of light" }).content).toContain("299792458");
    expect(lookupConstant({ name: "Avogadro's number" }).isError).toBeFalsy();
    expect(lookupConstant({ name: "G" }).content).toContain("6.67430e-11");
    expect(lookupConstant({ name: "g" }).content).toContain("9.80665");
    expect(lookupConstant({ name: "hbar" }).content).toContain("1.054571817e-34");
  });

  it("prefers an exact element symbol over a constant alias", () => {
    expect(lookupConstant({ name: "K" }).content).toMatch(/^Potassium/);
    expect(lookupConstant({ name: "k" }).content).toMatch(/^Boltzmann/);
    expect(lookupConstant({ name: "C" }).content).toMatch(/^Carbon/);
    expect(lookupConstant({ name: "c" }).content).toMatch(/^Speed of light/);
  });

  it("finds elements by name, including US spellings", () => {
    expect(lookupConstant({ name: "aluminum" }).content).toMatch(/^Aluminium \(Al\): atomic number 13/);
    expect(lookupConstant({ name: "iron" }).content).toContain("55.845");
    expect(findElement("Au")?.group).toBe(11);
  });

  it("reports unknown names as errors", () => {
    expect(lookupConstant({ name: "unobtainium" }).isError).toBe(true);
  });
});

describe("periodic table positions", () => {
  it.each([
    [1, 1, 1],
    [2, 18, 1],
    [6, 14, 2],
    [17, 17, 3],
    [26, 8, 4],
    [53, 17, 5],
    [56, 2, 6],
    [79, 11, 6],
    [82, 14, 6],
    [86, 18, 6],
    [88, 2, 7],
  ])("Z=%i is group %i, period %i", (z, group, period) => {
    expect(groupPeriod(z)).toEqual({ group, period });
  });

  it("puts lanthanides and actinides in no group", () => {
    expect(groupPeriod(60).group).toBeNull();
    expect(groupPeriod(92)).toEqual({ group: null, period: 7 });
  });
});

describe("tool plumbing", () => {
  it("declares a valid schema for each tool", () => {
    expect(TUTOR_TOOLS.map((t) => t.name)).toEqual([
      "calculate",
      "lookup_constant",
      "plot_function",
      "make_quiz",
      "show_steps",
    ]);
    for (const t of TUTOR_TOOLS) expect(t.input_schema.required?.length).toBeGreaterThan(0);
  });

  it("routes by name and rejects unknown tools", async () => {
    expect((await runTutorTool("calculate", { expression: "2+2" })).content).toBe("4");
    expect((await runTutorTool("rm_rf", {})).isError).toBe(true);
  });

  it("labels events for the UI", () => {
    expect(
      describeToolEvent({ name: "calculate", input: { expression: "2+2" }, output: "4", isError: false }),
    ).toBe("calculated 2+2 → 4");
    expect(findConstant("Planck")?.symbol).toBe("h");
  });
});
