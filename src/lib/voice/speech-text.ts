/**
 * Pure helpers that turn a tutor reply (Markdown + LaTeX) into text a speech
 * synthesizer reads well, and pick a stable voice per tutor. No DOM access.
 */

const GREEK: Record<string, string> = {
  alpha: "alpha",
  beta: "beta",
  gamma: "gamma",
  delta: "delta",
  epsilon: "epsilon",
  varepsilon: "epsilon",
  zeta: "zeta",
  eta: "eta",
  theta: "theta",
  vartheta: "theta",
  iota: "iota",
  kappa: "kappa",
  lambda: "lambda",
  mu: "mu",
  nu: "nu",
  xi: "xi",
  pi: "pi",
  rho: "rho",
  sigma: "sigma",
  tau: "tau",
  upsilon: "upsilon",
  phi: "phi",
  varphi: "phi",
  chi: "chi",
  psi: "psi",
  omega: "omega",
  Gamma: "capital gamma",
  Delta: "capital delta",
  Theta: "capital theta",
  Lambda: "capital lambda",
  Sigma: "capital sigma",
  Phi: "capital phi",
  Psi: "capital psi",
  Omega: "capital omega",
  Pi: "capital pi",
};

const SYMBOLS: Record<string, string> = {
  cdot: " times ",
  times: " times ",
  div: " divided by ",
  pm: " plus or minus ",
  mp: " minus or plus ",
  leq: " is less than or equal to ",
  le: " is less than or equal to ",
  geq: " is greater than or equal to ",
  ge: " is greater than or equal to ",
  neq: " is not equal to ",
  ne: " is not equal to ",
  approx: " is approximately ",
  infty: " infinity ",
  to: " to ",
  rightarrow: " gives ",
  Rightarrow: " implies ",
  implies: " implies ",
  sum: " the sum of ",
  int: " the integral of ",
  lim: " the limit ",
  partial: " partial ",
  nabla: " del ",
  degree: " degrees ",
  circ: " degrees ",
  ldots: " and so on ",
  cdots: " and so on ",
  dots: " and so on ",
  sin: " sine ",
  cos: " cosine ",
  tan: " tangent ",
  log: " log ",
  ln: " natural log ",
  exp: " exp ",
  in: " in ",
  propto: " is proportional to ",
};

/** Reads one {...} group starting at s[i] === "{"; returns [content, indexAfter]. */
function group(s: string, i: number): [string, number] {
  if (s[i] !== "{") {
    // Single-token argument: \frac12, x^2
    return [s[i] ?? "", i + 1];
  }
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === "{") depth++;
    else if (s[j] === "}" && --depth === 0) return [s.slice(i + 1, j), j + 1];
  }
  return [s.slice(i + 1), s.length];
}

function power(exp: string): string {
  const e = exp.trim();
  if (e === "2") return " squared";
  if (e === "3") return " cubed";
  if (e === "-1") return " inverse";
  return ` to the power ${latexToSpeech(e).trim()}`;
}

/** Converts a LaTeX math fragment (without delimiters) to spoken words. Handles common cases only. */
export function latexToSpeech(tex: string): string {
  let out = "";
  let i = 0;
  while (i < tex.length) {
    const c = tex[i];
    if (c === "\\") {
      const m = /^\\([a-zA-Z]+|.)/.exec(tex.slice(i));
      const name = m ? m[1] : "";
      i += m?.[0].length ?? 1;
      if (name === "frac" || name === "dfrac" || name === "tfrac") {
        const [a, j] = group(tex, skipSpace(tex, i));
        const [b, k] = group(tex, skipSpace(tex, j));
        out += ` ${latexToSpeech(a).trim()} over ${latexToSpeech(b).trim()} `;
        i = k;
      } else if (name === "sqrt") {
        let start = skipSpace(tex, i);
        let root = "";
        if (tex[start] === "[") {
          const end = tex.indexOf("]", start);
          root = tex.slice(start + 1, end);
          start = skipSpace(tex, end + 1);
        }
        const [a, j] = group(tex, start);
        const prefix =
          root === "3" ? "cube root of" : root ? `${latexToSpeech(root).trim()}th root of` : "square root of";
        out += ` ${prefix} ${latexToSpeech(a).trim()} `;
        i = j;
      } else if (
        name === "text" ||
        name === "mathrm" ||
        name === "mathbf" ||
        name === "operatorname" ||
        name === "mathit"
      ) {
        const [a, j] = group(tex, skipSpace(tex, i));
        out += ` ${a} `;
        i = j;
      } else if (
        name === "left" ||
        name === "right" ||
        name === "," ||
        name === ";" ||
        name === "!" ||
        name === "quad" ||
        name === "qquad"
      ) {
        out += " ";
      } else if (name in GREEK) out += ` ${GREEK[name]} `;
      else if (name in SYMBOLS) out += SYMBOLS[name];
      else if (name === "\\") out += ", ";
      else out += ` ${name} `;
    } else if (c === "^") {
      const [e, j] = group(tex, skipSpace(tex, i + 1));
      out += power(e) + " ";
      i = j;
    } else if (c === "_") {
      const [e, j] = group(tex, skipSpace(tex, i + 1));
      out += ` sub ${latexToSpeech(e).trim()} `;
      i = j;
    } else if (c === "{" || c === "}") {
      i++;
    } else if (c === "=") {
      out += " equals ";
      i++;
    } else if (c === "+") {
      out += " plus ";
      i++;
    } else if (c === "-") {
      out += " minus ";
      i++;
    } else if (c === "*") {
      out += " times ";
      i++;
    } else if (c === "/") {
      out += " over ";
      i++;
    } else if (c === "<") {
      out += " is less than ";
      i++;
    } else if (c === ">") {
      out += " is greater than ";
      i++;
    } else if (c === "&") {
      i++;
    } else {
      out += c;
      i++;
    }
  }
  return out.replace(/\s+/g, " ").trim();
}

const skipSpace = (s: string, i: number) => {
  while (s[i] === " ") i++;
  return i;
};

/** Removes Markdown so the synthesizer doesn't read symbols; math becomes words; code is skipped. */
export function stripMarkdown(md: string): string {
  let s = md;
  // Code blocks are not read aloud.
  s = s.replace(/```[\s\S]*?(```|$)/g, " (see the code on screen) ");
  // Display then inline math.
  s = s.replace(/\\\[([\s\S]*?)\\\]/g, (_, m) => ` ${latexToSpeech(m)}. `);
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, (_, m) => ` ${latexToSpeech(m)}. `);
  s = s.replace(/\\\(([\s\S]*?)\\\)/g, (_, m) => ` ${latexToSpeech(m)} `);
  s = s.replace(/\$([^$\n]+)\$/g, (_, m) => ` ${latexToSpeech(m)} `);
  s = s.replace(/`([^`]+)`/g, "$1");
  // Links and images keep their text.
  s = s.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1");
  s = s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
  // A stage direction that opens a line ("*smiles* Look:") is not read; other italics are kept.
  s = s.replace(/^(\s*)\*([^*\n]{1,60})\*[ \t]+(?=\S)/gm, "$1");
  s = s.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/__([^_]+)__/g, "$1");
  s = s.replace(/(^|\W)[*_]([^*_\n]+)[*_](?=\W|$)/g, "$1$2");
  s = s.replace(/^\s{0,3}#{1,6}\s+/gm, "");
  s = s.replace(/^\s*>\s?/gm, "");
  s = s.replace(/^\s*[-*+]\s+/gm, "");
  s = s.replace(/^\s*(\d+)\.\s+/gm, "$1. ");
  s = s.replace(/^\s*([-*_]\s*){3,}$/gm, "");
  s = s.replace(/\|/g, ", ");
  return s
    .replace(/[ \t]+/g, " ")
    .split("\n")
    .map((l) => l.trim())
    .join("\n")
    .replace(/\n{2,}/g, "\n")
    .replace(/ +([.,!?])/g, "$1")
    .trim();
}

export type VoiceLike = { name: string; lang: string; localService?: boolean; default?: boolean };

/** Tutors whose real accent was British: their voice prefers en-GB when the device has one. */
const BRITISH =
  /newton|faraday|turing|darwin|lovelace|maxwell|dirac|hawking|babbage|boole|dalton|rutherford|franklin|hooke|boyle|cavendish|herschel|bragg|hodgkin|somerville/i;

/** 32-bit FNV-1a: stable across sessions so a tutor always gets the same voice. */
export function hashId(id: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Picks a deterministic English voice for a tutor, preferring British voices for British tutors. */
export function pickVoice<V extends VoiceLike>(voices: V[], tutorId: string): V | null {
  const english = voices.filter((v) => /^en([-_]|$)/i.test(v.lang));
  if (!english.length) return voices[0] ?? null;
  const gb = english.filter((v) => /^en[-_]GB/i.test(v.lang));
  const pool = BRITISH.test(tutorId) && gb.length ? gb : english;
  // Sort by name so the choice doesn't depend on the order the browser lists voices.
  const sorted = [...pool].sort((a, b) => a.name.localeCompare(b.name));
  return sorted[hashId(tutorId) % sorted.length];
}

/** Splits text into chunks the synthesizer handles reliably (Chrome stops long utterances). */
export function speechChunks(text: string, max = 220): string[] {
  const sentences =
    text
      .match(/[^.!?\n]+[.!?]*|\n/g)
      ?.map((s) => s.trim())
      .filter(Boolean) ?? [];
  const out: string[] = [];
  let cur = "";
  for (const s of sentences) {
    if ((cur + " " + s).trim().length > max && cur) {
      out.push(cur);
      cur = s;
    } else cur = (cur ? `${cur} ` : "") + s;
    while (cur.length > max) {
      const cut = cur.lastIndexOf(" ", max);
      const at = cut > 40 ? cut : max;
      out.push(cur.slice(0, at));
      cur = cur.slice(at).trim();
    }
  }
  if (cur) out.push(cur);
  return out;
}
