import type { Metadata } from "next";
import { headers } from "next/headers";
import { CreatorWizard } from "@/components/creator/CreatorWizard";
import { isPaid, siteConfig } from "@/config/site";
import { requireAdult } from "@/lib/auth";
import { countryFromHeaders, helplinesFor } from "@/lib/safety/crisis";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Create your own tutor" };

export default async function CreatePage() {
  const viewer = await requireAdult("/app/create");
  const { data } = await createAdminClient()
    .from("profiles")
    .select("free_creations_used,beans")
    .eq("id", viewer.user.id)
    .maybeSingle();
  const plan = viewer.profile!.plan;
  const left = isPaid(plan)
    ? null
    : Math.max(0, siteConfig.freeCharacterCreations - (data?.free_creations_used ?? 0));

  return (
    <CreatorWizard
      creationsLeft={left}
      beans={data?.beans ?? 0}
      helplines={helplinesFor(countryFromHeaders(await headers())).lines}
    />
  );
}
