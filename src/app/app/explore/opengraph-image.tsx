import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "Explore AI characters on Sippa";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Explore",
    headline: "Pick someone",
    highlight: "to talk to.",
    sub: "AI friends, study buddies and history's greatest minds — or brew your own.",
  });
}
