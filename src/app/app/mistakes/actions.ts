"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdult } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  dueMistakes,
  MISTAKE_COLUMNS,
  openMistakes,
  reviewMistake,
  type MistakeRow,
} from "@/lib/tutor/mistakes";
import { reviewItems } from "@/lib/tutor/mistakes-review";
import type { ReviewItem } from "@/lib/tutor/mistakes-review-core";

const id = z.number().int().positive();

/** Up to three due mistakes as review questions (fresh ones from the fast model when it can). */
export async function startReview(): Promise<ReviewItem[]> {
  const viewer = await requireAdult("/app/mistakes");
  const due = dueMistakes(await openMistakes(createAdminClient(), viewer.user.id, 50));
  return reviewItems(due);
}

/** Records one review answer and reschedules the mistake; three right in a row resolves it. */
export async function answerReview(mistakeId: number, correct: boolean): Promise<{ resolved: boolean }> {
  const viewer = await requireAdult("/app/mistakes");
  const admin = createAdminClient();
  const { data } = await admin
    .from("mistakes")
    .select(MISTAKE_COLUMNS)
    .eq("id", id.parse(mistakeId))
    .eq("user_id", viewer.user.id)
    .maybeSingle();
  if (!data) return { resolved: false };
  const next = reviewMistake(data as MistakeRow, Boolean(correct));
  const { error } = await admin
    .from("mistakes")
    .update(next)
    .eq("id", mistakeId)
    .eq("user_id", viewer.user.id);
  if (error) console.error("mistake review save:", error.message);
  revalidatePath("/app/mistakes");
  return { resolved: Boolean(next.resolved_at) };
}

/** "I understand this now": resolves a mistake without a review. */
export async function markUnderstood(form: FormData) {
  const viewer = await requireAdult("/app/mistakes");
  const mistakeId = id.parse(Number(form.get("id")));
  await createAdminClient()
    .from("mistakes")
    .update({ resolved_at: new Date().toISOString() })
    .eq("id", mistakeId)
    .eq("user_id", viewer.user.id);
  revalidatePath("/app/mistakes");
}
