"use server";

import { revalidatePath } from "next/cache";
import { requireAdult } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

/** Clears the learner model for the signed-in user (all subjects). */
export async function resetProgress() {
  const viewer = await requireAdult("/app/progress");
  await createAdminClient().from("learner_topics").delete().eq("user_id", viewer.user.id);
  revalidatePath("/app/progress");
}
