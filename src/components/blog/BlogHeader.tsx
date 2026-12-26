import Link from "next/link";
import { signupHref } from "@/lib/signup";
import { Logo } from "../Logo";
import { ThemeToggle } from "../ThemeToggle";
import { buttonClass } from "../ui/button";

/** The landing header links to sections of the home page, so the blog gets its own. */
export function BlogHeader() {
  return (
    <header className="border-border bg-bg/85 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" aria-label="Sippa home" className="shrink-0">
          <Logo />
        </Link>
        <Link href="/guides" className="hover:bg-surface-2 ml-2 rounded-lg px-3 py-1.5 text-sm font-bold">
          Guides
        </Link>
        <Link href="/blog" className="hover:bg-surface-2 rounded-lg px-3 py-1.5 text-sm font-bold">
          Blog
        </Link>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Link href={signupHref()} className={buttonClass({ size: "sm" })}>
            Start free
          </Link>
        </div>
      </div>
    </header>
  );
}
