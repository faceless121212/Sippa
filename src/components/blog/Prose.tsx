import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { Block } from "@/data/blog/types";
import { appUrl } from "@/lib/paths";
import { buttonClass } from "../ui/button";

/** App routes need a server; from the static landing they point at the deployed app. */
function siteHref(href: string): string {
  return href.startsWith("/app") || href.startsWith("/signup") || href.startsWith("/login")
    ? appUrl(href)
    : href;
}

function SmartLink({ href, children }: { href: string; children: ReactNode }) {
  const cls = "text-primary-ink font-bold underline underline-offset-2 hover:no-underline";
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={cls} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    );
  }
  const target = siteHref(href);
  // A full URL (the app on another host) can't go through next/link's base path.
  if (/^https?:\/\//.test(target) || target.startsWith("#")) {
    return (
      <a href={target} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={target} className={cls}>
      {children}
    </Link>
  );
}

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Renders **bold** and [text](href). Everything else is plain text (React escapes it). */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    if (m[1] !== undefined) out.push(<strong key={i}>{m[1]}</strong>);
    else
      out.push(
        <SmartLink key={i} href={m[3]}>
          {m[2]}
        </SmartLink>,
      );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return (
    <>{out.map((part, i) => (typeof part === "string" ? <Fragment key={`t${i}`}>{part}</Fragment> : part))}</>
  );
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/\*\*|\[|\]\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-[1.0625rem] leading-relaxed">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case "h2":
            return (
              <h2
                key={i}
                id={slugifyHeading(b.text)}
                className="font-display scroll-mt-24 pt-6 text-2xl font-extrabold"
              >
                <Inline text={b.text} />
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="font-display pt-2 text-xl font-bold">
                <Inline text={b.text} />
              </h3>
            );
          case "ul":
          case "ol": {
            const List = b.type;
            return (
              <List key={i} className={`space-y-2 pl-6 ${b.type === "ul" ? "list-disc" : "list-decimal"}`}>
                {b.items.map((item, j) => (
                  <li key={j}>
                    <Inline text={item} />
                  </li>
                ))}
              </List>
            );
          }
          case "table":
            return (
              <div key={i} className="border-border overflow-x-auto rounded-xl border">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <thead className="bg-surface-2">
                    <tr>
                      {b.head.map((h) => (
                        <th key={h} scope="col" className="px-3 py-2 font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r} className="border-border border-t align-top">
                        {row.map((cell, c) => (
                          <td key={c} className={`px-3 py-2 ${c === 0 ? "font-bold" : ""}`}>
                            <Inline text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "note":
            return (
              <p key={i} role="note" className="border-border bg-surface-2 rounded-xl border p-4 text-base">
                <Inline text={b.text} />
              </p>
            );
          case "cta":
            return (
              <aside key={i} className="border-primary bg-surface-2 rounded-2xl border-2 p-5 sm:p-6">
                <p className="font-display text-xl font-extrabold">{b.title}</p>
                <p className="mt-2 text-base">
                  <Inline text={b.text} />
                </p>
                <CtaLink href={b.href} label={b.label} />
              </aside>
            );
        }
      })}
    </div>
  );
}

function CtaLink({ href, label }: { href: string; label: string }) {
  const target = siteHref(href);
  const cls = buttonClass({ className: "mt-4" });
  return /^https?:\/\//.test(target) || target.startsWith("#") ? (
    <a href={target} className={cls}>
      {label}
    </a>
  ) : (
    <Link href={target} className={cls}>
      {label}
    </Link>
  );
}
