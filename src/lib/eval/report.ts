import { passed, pct, signedPts, summarize, type Comparison, type EvalRun, type Metrics } from "./score";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const COLS: [keyof Metrics, string][] = [
  ["pass", "Pass"],
  ["correct", "Correct"],
  ["pedagogy", "Teaching"],
  ["inCharacter", "In character"],
];

function row(label: string, m: Metrics) {
  return `<tr><th scope="row">${esc(label)}</th>${COLS.map(([k]) => `<td>${pct(m[k] as number)}</td>`).join("")}<td>${m.tools.toFixed(1)}</td><td>${(m.p50ms / 1000).toFixed(1)}s</td><td>${m.numeric === null ? "—" : `${pct(m.numeric)} (${m.numericN})`}</td><td>${m.graded}/${m.n}</td></tr>`;
}

const head = `<tr><th></th>${COLS.map(([, l]) => `<th scope="col">${l}</th>`).join("")}<th scope="col">Tool calls</th><th scope="col">Median time</th><th scope="col">Right number</th><th scope="col">Graded</th></tr>`;

/** Plain-text summary for the terminal and the PR description. */
export function renderText(run: EvalRun, comparisons: Comparison[] = []): string {
  const s = summarize(run.results);
  const lines = [
    `Eval ${run.id} · tutor ${run.models.tutor} · judge ${run.models.judge} · ${run.dataset.cases} cases`,
  ];
  for (const [variant, v] of Object.entries(s)) {
    const o = v.overall;
    lines.push(
      `  ${variant.padEnd(9)} pass ${pct(o.pass).padStart(4)}  correct ${pct(o.correct).padStart(4)}  teaching ${pct(o.pedagogy).padStart(4)}  in character ${pct(o.inCharacter).padStart(4)}  tools/reply ${o.tools.toFixed(1)}${o.numeric === null ? "" : `  right number ${pct(o.numeric)} of ${o.numericN}`}  (${o.graded}/${o.n} graded)`,
    );
  }
  for (const c of comparisons) {
    lines.push(
      `  vs previous (${c.variant}): pass ${signedPts(c.passDelta)}, correct ${signedPts(c.correctDelta)}, teaching ${signedPts(c.pedagogyDelta)}` +
        (c.regressions.length ? `; regressions: ${c.regressions.join(", ")}` : "") +
        (c.fixes.length ? `; fixed: ${c.fixes.join(", ")}` : ""),
    );
  }
  return lines.join("\n");
}

/** Self-contained HTML report: summary tables, then every case with the reply and the grader's reasoning. */
export function renderHtml(run: EvalRun, comparisons: Comparison[] = []): string {
  const s = summarize(run.results);
  const tables = Object.entries(s)
    .map(
      ([variant, v]) => `<section><h2>${esc(variant)}</h2>
<table>${head}${row("Overall", v.overall)}
${Object.entries(v.bySubject)
  .map(([k, m]) => row(k, m))
  .join("\n")}
${Object.entries(v.byKind)
  .map(([k, m]) => row(`${k} cases`, m))
  .join("\n")}</table></section>`,
    )
    .join("\n");
  const compare = comparisons.length
    ? `<section><h2>Compared with the previous run</h2><ul>${comparisons
        .map(
          (c) =>
            `<li><b>${esc(c.variant)}</b>: pass ${signedPts(c.passDelta)}, correct ${signedPts(c.correctDelta)}, teaching ${signedPts(c.pedagogyDelta)}${
              c.regressions.length ? `. Regressions: ${c.regressions.map(esc).join(", ")}` : ""
            }${c.fixes.length ? `. Fixed: ${c.fixes.map(esc).join(", ")}` : ""}</li>`,
        )
        .join("")}</ul></section>`
    : "";
  const cases = run.results
    .map((r) => {
      const ok = passed(r);
      const g = r.grade;
      const flags = g
        ? `${g.correct ? "✓" : "✗"} correct · ${g.pedagogy ? "✓" : "✗"} teaching · ${g.in_character ? "✓" : "✗"} in character`
        : `error: ${esc(r.error ?? "not graded")}`;
      return `<details class="${ok ? "ok" : "bad"}"><summary><span class="dot"></span><code>${esc(r.id)}</code> · ${esc(r.variant)} · ${esc(r.kind)} · ${esc(r.tutor)} <small>${flags}</small></summary>
<p><b>Learner:</b> ${esc(r.prompt)}</p>
${r.tools.length ? `<p><b>Tools:</b> ${r.tools.map((t) => esc(t.label)).join(" · ")}</p>` : ""}
<pre>${esc(r.reply)}</pre>
${g ? `<p><b>Grader:</b> ${esc(g.reasoning)}</p>` : ""}</details>`;
    })
    .join("\n");

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sippa tutor eval ${esc(run.id)}</title>
<style>
body{font:15px/1.5 system-ui,sans-serif;max-width:980px;margin:2rem auto;padding:0 1rem;color:#1a1a1a;background:#fafafa}
h1{font-size:1.6rem;margin-bottom:.2rem}h2{font-size:1.15rem;margin-top:2rem}
table{border-collapse:collapse;width:100%;background:#fff}th,td{padding:.35rem .6rem;border-bottom:1px solid #e5e5e5;text-align:right}
th[scope=row]{text-align:left;font-weight:600}tr:nth-child(2) th,tr:nth-child(2) td{font-weight:700;background:#f3f3f3}
details{background:#fff;border:1px solid #e5e5e5;border-radius:8px;margin:.4rem 0;padding:.5rem .8rem}
summary{cursor:pointer}small{color:#666;margin-left:.4rem}.dot{display:inline-block;width:.6rem;height:.6rem;border-radius:50%;margin-right:.4rem}
.ok .dot{background:#16a34a}.bad .dot{background:#dc2626}pre{white-space:pre-wrap;background:#f6f6f6;padding:.6rem;border-radius:6px}
.meta{color:#666}
</style></head><body>
<h1>Sippa tutor eval</h1>
<p class="meta">Run ${esc(run.id)} · ${esc(run.startedAt)} · tutor model ${esc(run.models.tutor)} · judge ${esc(run.models.judge)} · ${run.dataset.cases} cases from ${esc(run.dataset.path)}</p>
<p class="meta">Pass = factually correct <i>and</i> good teaching for the case type (direct answer, guide without giving it away, correct a misconception, find the error in the learner's work).</p>
${compare}
${tables}
<h2>Cases</h2>
${cases}
</body></html>
`;
}
