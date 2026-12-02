import type { Metadata } from "next";
import { socialMeta } from "@/lib/seo";
import { SegmentLanding } from "@/components/segments/SegmentLanding";

const title = "Sippa Love — AI romance that remembers you";
const description = "Slow burns and sweet flirting with AI characters who remember your day. 18+.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...socialMeta(title, description, "/love"),
  alternates: { canonical: "/love" },
  // Romance is 18+: label this page (only) as adult so SafeSearch filters it, not the whole site.
  other: { rating: "adult" },
};

export default function Page() {
  return <SegmentLanding id="love" />;
}
