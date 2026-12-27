import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { loadLearner } from "@/lib/tutor/learner";
import type { TopicRow } from "@/lib/tutor/learner-model";
import { recordMistakes, type MistakeInput } from "@/lib/tutor/mistakes";
import { ITEM_BY_ID } from "./items";
import type { PlacementResult, StepInput } from "./session";

/**
 * Saves a finished placement: seeds learner_topics (same row shape applyObservation writes, so
 * every tutor reads it from the first message) and records goal/exam/subject/θ on the profile.
 * A retake blends with what is already known instead of overwriting it.
 */
export async function savePlacement(
  userId: string,
  input: Pick<StepInput, "goal" | "exam" | "subject"> & { answers?: StepInput["answers"] },
  result: PlacementResult,
): Promise<void> {
  const admin = createAdminClient();
  const now = new Date().toISOString();
  const existing = new Map(
    (await loadLearner(admin, userId, 200))
      .filter((r) => r.subject === result.subject)
      .map((r) => [r.topic, r]),
  );
  const rows: (TopicRow & { user_id: string })[] = result.seeds.map((s) => {
    const prev = existing.get(s.topic);
    return {
      user_id: userId,
      subject: result.subject,
      topic: s.topic,
      mastery: prev ? Math.round((prev.mastery + s.mastery) / 2) : s.mastery,
      mistakes: prev?.mistakes ?? [],
      observations: (prev?.observations ?? 0) + s.asked,
      last_practiced: now,
    };
  });
  if (rows.length) {
    const { error } = await admin
      .from("learner_topics")
      .upsert(rows, { onConflict: "user_id,subject,topic" });
    if (error) throw error;
  }
  const { error } = await admin
    .from("profiles")
    .update({
      goal: input.goal ?? null,
      exam: input.goal === "exam" ? (input.exam ?? null) : null,
      main_subject: input.subject,
      placement_theta: result.theta,
      placed_at: now,
    })
    .eq("id", userId);
  // Before migration 0017 the columns don't exist; the learner model is still saved.
  if (error) console.error("placement profile:", error.message);
  // Mistake notebook: questions missed at or below their level are real gaps, not stretch items.
  await recordMistakes(userId, placementMistakes(input.answers ?? [], result), { admin });
}

/** Wrong answers on items no harder than the learner's estimated level, at most five. */
export function placementMistakes(answers: StepInput["answers"], result: PlacementResult): MistakeInput[] {
  const out: MistakeInput[] = [];
  for (const a of answers) {
    const item = ITEM_BY_ID.get(a.id);
    if (!item || item.subject !== result.subject || a.choice === item.answer || item.b > result.theta)
      continue;
    out.push({
      subject: item.subject,
      topic: item.topic,
      question: item.stem,
      wrong: a.choice >= 0 ? (item.options[a.choice] ?? null) : "I don't know",
      correct: item.options[item.answer],
      source: "placement",
    });
  }
  return out.slice(0, 5);
}
