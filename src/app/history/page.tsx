import type { Metadata } from "next";
import { socialMeta } from "@/lib/seo";
import { SegmentLanding } from "@/components/segments/SegmentLanding";

const title = "Sippa History — talk to history's greatest minds";
const description =
  "Debate Marcus Aurelius, ask Marie Curie about radium, or solve a case with a Victorian detective.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...socialMeta(title, description, "/history"),
  alternates: { canonical: "/history" },
};

export default function Page() {
  return <SegmentLanding id="history" />;
}
