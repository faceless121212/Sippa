import Link from "next/link";

/** Home line: how many notebook mistakes are due for a quick review. Hidden when none. */
export function MistakesDue({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <Link
      href="/app/mistakes"
      className="border-border hover:border-text flex items-center justify-between gap-3 rounded-2xl border p-4 transition-colors"
    >
      <span>
        <span className="font-bold">
          {count} mistake{count === 1 ? "" : "s"} to review
        </span>
        <span className="text-muted block text-sm">A 2-minute quiz on what you got wrong, so it sticks.</span>
      </span>
      <span className="text-primary-ink shrink-0 text-sm font-bold">Review →</span>
    </Link>
  );
}
