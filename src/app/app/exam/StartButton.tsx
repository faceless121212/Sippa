"use client";

import { useFormStatus } from "react-dom";
import { buttonClass } from "@/components/ui/button";

/** Writing a paper takes up to a minute: say so while the form is pending. */
export function StartButton({ primary }: { primary: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={buttonClass({ variant: primary ? "primary" : "secondary", size: "sm" })}
    >
      {pending ? "Writing your paper… (up to a minute)" : "Start paper"}
    </button>
  );
}
