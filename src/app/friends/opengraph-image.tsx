import { segments } from "@/config/segments";
import { ogSize, renderOgImage } from "@/lib/og-image";

const s = segments.friends;

export const alt = `${s.eyebrow} — ${s.title} ${s.highlight}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({ eyebrow: s.eyebrow, headline: s.title, highlight: s.highlight, sub: s.points[0] });
}
