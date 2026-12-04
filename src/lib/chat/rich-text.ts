/**
 * Splits chat text into the pieces MessageText renders: fenced code, inline code, LaTeX math
 * ($…$ and $$…$$) and *actions*. Pure, so it's easy to test and runs on server and client.
 *
 * Inline math needs a non-space right after the opening $ and right before the closing one,
 * and the closing $ can't be followed by a digit — so prices like "$5 to $10" stay text.
 * Unclosed markers (e.g. mid-stream) are left as plain text.
 */
export type RichPart =
  | { type: "text"; text: string }
  | { type: "action"; text: string }
  | { type: "code"; text: string; lang: string }
  | { type: "inlineCode"; text: string }
  | { type: "math"; tex: string; display: boolean };

const PATTERN =
  /```([\w+-]*)[^\S\n]*\n?([\s\S]*?)```|\$\$([\s\S]+?)\$\$|`([^`\n]+)`|\$(?![\s$])([^$\n]*?[^\s\\$])\$(?!\d)|\*([^*\n]+)\*/g;

export function parseRichText(text: string): RichPart[] {
  const parts: RichPart[] = [];
  let last = 0;
  for (const m of text.matchAll(PATTERN)) {
    if (m.index > last) parts.push({ type: "text", text: text.slice(last, m.index) });
    if (m[2] !== undefined) parts.push({ type: "code", lang: m[1] ?? "", text: m[2].replace(/\n$/, "") });
    else if (m[3] !== undefined) parts.push({ type: "math", tex: m[3].trim(), display: true });
    else if (m[4] !== undefined) parts.push({ type: "inlineCode", text: m[4] });
    else if (m[5] !== undefined) parts.push({ type: "math", tex: m[5], display: false });
    else parts.push({ type: "action", text: m[6] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ type: "text", text: text.slice(last) });
  return parts;
}
