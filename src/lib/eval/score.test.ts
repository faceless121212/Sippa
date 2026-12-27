import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { subjectsOf } from "@/config/subjects";
import { characterById } from "@/data/characters";
import { CASE_KINDS, validateDataset } from "./dataset";
import { renderHtml, renderText } from "./report";
import { compareRuns, metrics, passed, summarize, type CaseResult, type EvalRun } from "./score";

const res = (over: Partial<CaseResult> & { id: string }): CaseResult => ({
  subject: "math",
  kind: "direct",
  tutor: "leonhard-euler",
  variant: "tools",
  prompt: "q",
  reply: "a",
  tools: [],
  ms: 1000,
  grade: { reasoning: "r", correct: true, pedagogy: true, in_character: true },
  ...over,
});
const g = (correct: boolean, pedagogy: boolean, in_character = true) => ({
  reasoning: "r",
  correct,
  pedagogy,
  in_character,
});
const run = (results: CaseResult[], id = "run"): EvalRun => ({
  id,
  startedAt: "2026-12-25T00:00:00Z",
  models: { tutor: "tutor-model", judge: "judge-model" },
  dataset: { path: "evals/tutor-cases.json", cases: results.length },
  results,
});

describe("metrics", () => {
  it("counts pass as correct AND good teaching, over graded cases only", () => {
    const m = metrics([
      res({ id: "a" }),
      res({ id: "b", grade: g(true, false) }),
      res({ id: "c", grade: g(false, true, false), tools: [{ name: "calculate", label: "x", ok: true }] }),
      res({ id: "d", grade: null, error: "judge: boom", ms: 5000 }),
    ]);
    expect(m).toMatchObject({ n: 4, graded: 3, tools: 0.25, p50ms: 1000 });
    expect(m.pass).toBeCloseTo(1 / 3);
    expect(m.correct).toBeCloseTo(2 / 3);
    expect(m.pedagogy).toBeCloseTo(2 / 3);
    expect(m.inCharacter).toBeCloseTo(2 / 3);
  });

  it("is all zeros (numeric null) for an empty set", () => {
    expect(metrics([])).toEqual({
      n: 0,
      graded: 0,
      pass: 0,
      correct: 0,
      pedagogy: 0,
      inCharacter: 0,
      tools: 0,
      p50ms: 0,
      numeric: null,
      numericN: 0,
    });
  });
});

describe("summarize", () => {
  it("splits by variant, subject and kind", () => {
    const s = summarize([
      res({ id: "a" }),
      res({ id: "a", variant: "no-tools", grade: g(false, true) }),
      res({ id: "b", subject: "physics", kind: "guide", grade: g(true, false) }),
    ]);
    expect(Object.keys(s)).toEqual(["tools", "no-tools"]);
    expect(s.tools.overall.pass).toBe(0.5);
    expect(s.tools.bySubject.physics.pass).toBe(0);
    expect(s.tools.byKind.direct.pass).toBe(1);
    expect(s["no-tools"].overall.correct).toBe(0);
  });
});

describe("compareRuns", () => {
  it("reports deltas, regressions and fixes on cases both runs graded", () => {
    const before = run([res({ id: "a" }), res({ id: "b", grade: g(false, true) }), res({ id: "c" })]);
    const after = run([
      res({ id: "a", grade: g(false, true) }),
      res({ id: "b" }),
      res({ id: "c", grade: null }),
      res({ id: "new" }),
    ]);
    const [c] = compareRuns(before, after);
    expect(c.variant).toBe("tools");
    expect(c.regressions).toEqual(["a"]);
    expect(c.fixes).toEqual(["b"]);
    expect(c.passDelta).toBe(0); // a and b swapped; c (ungraded now) and "new" (not in before) are left out
  });
});

describe("reports", () => {
  const r = run([
    res({ id: "math-1", reply: "<script>alert(1)</script>" }),
    res({ id: "math-2", grade: g(true, false) }),
  ]);

  it("renders a terminal summary", () => {
    const text = renderText(r);
    expect(text).toContain("pass  50%");
    expect(text).toContain("tutor tutor-model");
  });

  it("renders escaped, self-contained HTML", () => {
    const html = renderHtml(r, compareRuns(r, r));
    expect(html.startsWith("<!DOCTYPE html>")).toBe(true);
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("Compared with the previous run");
    expect(passed(r.results[0])).toBe(true);
  });
});

describe("dataset", () => {
  const raw = JSON.parse(readFileSync("evals/tutor-cases.json", "utf8"));
  const tutorSubjects = (id: string) => {
    const ch = characterById(id);
    return ch ? subjectsOf(ch.tags).map((s) => s.id) : null;
  };

  it("is valid: unique ids, real tutors who teach the case's subject", () => {
    const { cases, problems } = validateDataset(raw, tutorSubjects);
    expect(problems).toEqual([]);
    expect(cases.length).toBeGreaterThanOrEqual(32);
  });

  it("covers every subject with every kind of case", () => {
    const { cases } = validateDataset(raw, tutorSubjects);
    for (const subject of ["math", "physics", "chemistry", "cs"])
      for (const kind of CASE_KINDS)
        expect(
          cases.some((c) => c.subject === subject && c.kind === kind),
          `${subject}/${kind}`,
        ).toBe(true);
  });

  it("flags bad datasets", () => {
    const bad = {
      version: 1,
      cases: [
        { ...raw.cases[0] },
        { ...raw.cases[0], tutor: "nobody" },
        { ...raw.cases[0], id: "x", subject: "cs" },
      ],
    };
    expect(validateDataset(bad, tutorSubjects).problems).toEqual([
      `duplicate id ${raw.cases[0].id}`,
      `${raw.cases[0].id}: unknown tutor nobody`,
      `x: ${raw.cases[0].tutor} doesn't teach cs`,
    ]);
  });
});
