import type { Metadata } from "next";
import { socialMeta } from "@/lib/seo";
import { SegmentLanding } from "@/components/segments/SegmentLanding";

const title = "Sippa Friends — an AI friend who's always there";
const description =
  "Study buddies, gaming partners and late-night listeners who remember what matters to you.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...socialMeta(title, description, "/friends"),
  alternates: { canonical: "/friends" },
};

export default function Page() {
  return <SegmentLanding id="friends" />;
}
