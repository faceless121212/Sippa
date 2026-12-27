/**
 * Builds the printable formula-sheet PDFs in public/formula-sheets/<slug>.pdf from the same data
 * as the /formula-sheets pages (src/content/formula-sheets), typeset with KaTeX and printed by
 * headless Chromium (A4, our own layout and branding).
 *
 *   npm run formula:pdfs                 # all sheets
 *   npm run formula:pdfs -- ap-physics-1-formula-sheet
 *
 * Re-run after editing a sheet, and commit the PDFs.
 */
import katex from "katex";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { formulaSheetPath, formulaSheets } from "../src/content/formula-sheets";
import type { FormulaSheet } from "../src/content/formula-sheets/types";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.sippa.tech").replace(/\/$/, "");
const OUT = path.join(process.cwd(), "public", "formula-sheets");
const KATEX_DIR = path.join(process.cwd(), "node_modules", "katex", "dist");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tex = (src: string) =>
  katex.renderToString(src, { displayMode: true, throwOnError: true, output: "html" });

async function katexCss(): Promise<string> {
  // Point the font URLs at the files on disk so the PDF embeds them.
  const css = await readFile(path.join(KATEX_DIR, "katex.min.css"), "utf8");
  const fonts = pathToFileURL(path.join(KATEX_DIR, "fonts")).href;
  return css.replace(/url\(fonts\//g, `url(${fonts}/`);
}

function html(s: FormulaSheet, css: string): string {
  const url = `${SITE}${formulaSheetPath(s.slug)}`;
  const sections = s.sections
    .map(
      (sec) =>
        `<section><h2>${esc(sec.title)}</h2>${sec.formulas
          .map(
            (f) => `<div class="f">
  <div class="name">${esc(f.name)}${f.given ? "" : ' <span class="mem">memorize</span>'}</div>
  <div class="tex">${tex(f.tex)}</div>
  <div class="use">${esc(f.use)}${f.vars ? ` <span class="vars">${esc(f.vars)}</span>` : ""}</div>
</div>`,
          )
          .join("")}</section>`,
    )
    .join("");
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
@page { size: A4; margin: 14mm 12mm 16mm; }
* { box-sizing: border-box; }
body { font: 9.2pt/1.35 -apple-system, "Segoe UI", Helvetica, Arial, sans-serif; color: #111; margin: 0; }
header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2.5px solid #111; padding-bottom: 6px; margin-bottom: 8px; }
.brand { font-weight: 800; font-size: 15pt; letter-spacing: -0.03em; }
.brand b { color: #9acd00; }
h1 { font-size: 16pt; margin: 0; letter-spacing: -0.02em; }
.sub { color: #555; font-size: 8.5pt; margin: 2px 0 0; }
.note { background: #f4f9e6; border: 1px solid #d6eaa0; border-radius: 6px; padding: 5px 8px; font-size: 8pt; margin-bottom: 8px; }
main { columns: 2; column-gap: 9mm; }
section { break-inside: auto; }
h2 { font-size: 10.5pt; margin: 8px 0 4px; padding: 2px 0; border-bottom: 1px solid #ccc; break-after: avoid; }
.f { break-inside: avoid; padding: 3px 0 4px; border-bottom: 1px dotted #ddd; }
.name { font-weight: 700; font-size: 8.6pt; }
.mem { font-weight: 700; font-size: 6.8pt; text-transform: uppercase; background: #9acd00; color: #000; border-radius: 3px; padding: 0 3px; margin-left: 3px; }
.tex .katex-display { margin: 2px 0; text-align: left; }
.tex .katex-display > .katex { text-align: left; font-size: 1.02em; }
.tex { overflow: hidden; }
.use { color: #333; font-size: 7.8pt; }
.vars { color: #666; display: block; }
.cta { margin-top: 10px; border-top: 2px solid #111; padding-top: 6px; font-size: 8.5pt; break-inside: avoid; }
</style></head><body>
<header><div><h1>${esc(s.exam)} formula sheet</h1><p class="sub">${esc(s.board)} · ${s.sections.reduce((n, x) => n + x.formulas.length, 0)} formulas with meanings · updated ${s.updated}</p></div><div class="brand">sippa<b>.</b></div></header>
<div class="note">${
    s.reference
      ? `Our own compilation, not an official sheet. <b>MEMORIZE</b> marks the core formulas most courses expect you to know by heart. If your exam gives you a sheet, check your exam board's current version. Explanations and FAQs: ${esc(url)}`
      : `Our own compilation, not the official exam-board sheet. <b>MEMORIZE</b> marks formulas that are usually <i>not</i> printed on the official sheet. Sheets change between years: check your exam board's current sheet. Explanations and FAQs: ${esc(url)}`
  }</div>
<main>${sections}</main>
<div class="cta"><b>Practise with a tutor:</b> learn ${esc(s.exam)} with an AI portrayal of ${esc(s.tutor.name)} who gives hints instead of answers and checks every calculation. Free at ${esc(SITE.replace(/^https?:\/\//, ""))}.</div>
</body></html>`;
}

async function main() {
  const only = process.argv.slice(2);
  const sheets = only.length ? formulaSheets.filter((s) => only.includes(s.slug)) : formulaSheets;
  if (!sheets.length) throw new Error(`No sheet matches ${only.join(", ")}`);
  await mkdir(OUT, { recursive: true });
  const css = await katexCss();
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    // Measure formulas at the printed width (A4 minus 12 mm margins ≈ 186 mm ≈ 703 CSS px), in
    // print media, so the shrink-to-fit below sees the same column width as the PDF.
    await page.setViewportSize({ width: 703, height: 1000 });
    await page.emulateMedia({ media: "print" });
    for (const s of sheets) {
      // A file URL lets the page load the KaTeX fonts from disk.
      const tmp = path.join(OUT, `.${s.slug}.html`);
      await writeFile(tmp, html(s, css));
      await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      // Shrink any formula wider than its column instead of clipping it.
      await page.evaluate(() => {
        for (const el of Array.from(document.querySelectorAll<HTMLElement>(".tex"))) {
          const k = el.querySelector<HTMLElement>(".katex-html");
          const w = k?.getBoundingClientRect().width ?? 0;
          if (k && w > el.clientWidth)
            (el.querySelector(".katex") as HTMLElement).style.fontSize = `${(el.clientWidth / w) * 0.97}em`;
        }
      });
      const file = path.join(OUT, `${s.slug}.pdf`);
      await page.pdf({
        path: file,
        format: "A4",
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: "<span></span>",
        footerTemplate: `<div style="font-size:7pt;color:#666;width:100%;padding:0 12mm;display:flex;justify-content:space-between"><span>${esc(
          `${SITE.replace(/^https?:\/\//, "")}${formulaSheetPath(s.slug)}`,
        )}</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`,
        margin: { top: "14mm", bottom: "16mm", left: "12mm", right: "12mm" },
      });
      await import("node:fs/promises").then((fs) => fs.rm(tmp));
      const pages = (await readFile(file, "latin1")).match(/\/Type\s*\/Page[^s]/g)?.length ?? 0;
      console.log(`${s.slug}.pdf  ${Math.round((await stat(file)).size / 1024)} KB, ${pages} pages`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
