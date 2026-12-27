import { appUrl } from "./paths";

/** Every landing-page CTA goes to sign-up, then on to `next` (onboarding + placement by default). */
export function signupHref(next = "/app/welcome"): string {
  return appUrl(`/signup?next=${encodeURIComponent(next)}`);
}
