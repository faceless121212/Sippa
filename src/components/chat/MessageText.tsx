import katex from "katex";
import "katex/dist/katex.min.css";
import { Fragment } from "react";
import { parseRichText } from "@/lib/chat/rich-text";

/** KaTeX escapes its input and runs with trust off, so its HTML is safe to inject. */
function renderMath(tex: string, display: boolean): string {
  return katex.renderToString(tex, { displayMode: display, throwOnError: false, output: "htmlAndMathml" });
}

/**
 * Renders chat text: *actions* in asterisks become italics (dimmed unless `dim={false}`),
 * LaTeX ($…$, $$…$$) becomes typeset math, and `code` / ```fenced code``` gets a code style.
 */
export function MessageText({ text, dim = true }: { text: string; dim?: boolean }) {
  return (
    <>
      {parseRichText(text).map((p, i) => {
        switch (p.type) {
          case "action":
            return (
              <em key={i} className={dim ? "opacity-70" : undefined}>
                {p.text}
              </em>
            );
          case "math":
            return p.display ? (
              <span
                key={i}
                className="my-2 block overflow-x-auto overflow-y-hidden"
                dangerouslySetInnerHTML={{ __html: renderMath(p.tex, true) }}
              />
            ) : (
              <span key={i} dangerouslySetInnerHTML={{ __html: renderMath(p.tex, false) }} />
            );
          case "code":
            return (
              <pre
                key={i}
                className="my-2 overflow-x-auto rounded-lg bg-black/80 p-3 font-mono text-[13px] leading-snug whitespace-pre text-white"
              >
                <code data-lang={p.lang || undefined}>{p.text}</code>
              </pre>
            );
          case "inlineCode":
            return (
              <code
                key={i}
                className="rounded bg-black/10 px-1 py-0.5 font-mono text-[0.9em] dark:bg-white/15"
              >
                {p.text}
              </code>
            );
          default:
            return <Fragment key={i}>{p.text}</Fragment>;
        }
      })}
    </>
  );
}
