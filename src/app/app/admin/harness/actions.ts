"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { subjectsOf } from "@/config/subjects";
import { requireAdmin } from "@/lib/auth";
import { CASE_KINDS } from "@/lib/eval/dataset";
import { audit } from "@/lib/moderation";
import { createAdminClient } from "@/lib/supabase/admin";
import { kindFor, referenceFrom } from "@/lib/tutor/eval-candidates";

const PATH = "/app/admin/harness";

async function ctx() {
  const viewer = await requireAdmin();
  return { actor: viewer.user.id, admin: createAdminClient() };
}

/** Self-critique flywheel: turn a trace the checker flagged into a pending eval case. */
export async function proposeEvalCase(form: FormData) {
  const { actor, admin } = await ctx();
  const traceId = z.coerce.number().int().positive().parse(form.get("trace_id"));
  const { data: t } = await admin
    .from("tutor_traces")
    .select("id,chat_id,message_id,character_id,plan,issues")
    .eq("id", traceId)
    .single();
  if (!t?.chat_id || !t.character_id) return;
  const issues = (t.issues ?? []) as { claim: string; problem: string }[];
  if (!issues.length) return;

  // The learner's message is the last user message before the reply this trace produced.
  let q = admin.from("messages").select("content").eq("chat_id", t.chat_id).eq("role", "user");
  if (t.message_id) q = q.lt("id", t.message_id);
  const { data: msg } = await q.order("id", { ascending: false }).limit(1).maybeSingle();
  const { data: ch } = await admin.from("characters").select("tags").eq("id", t.character_id).maybeSingle();
  const subject = subjectsOf((ch?.tags as string[] | null) ?? [])[0]?.id;
  const prompt = (msg?.content as string | undefined)?.trim();
  if (!subject || !prompt || prompt.length < 5) return;

  const plan = t.plan as { intent?: string } | null;
  await admin.from("eval_candidates").upsert(
    {
      trace_id: t.id,
      prompt: prompt.slice(0, 4000),
      reference: referenceFrom(issues),
      subject,
      tutor: t.character_id,
      kind: kindFor(plan?.intent, issues),
    },
    { onConflict: "trace_id", ignoreDuplicates: true },
  );
  await audit(admin, actor, "eval_candidate.propose", "tutor_trace", String(t.id));
  revalidatePath(PATH);
}

const Review = z.object({
  id: z.coerce.number().int().positive(),
  decision: z.enum(["promoted", "dismissed"]),
  prompt: z.string().trim().min(5).max(4000),
  reference: z.string().trim().min(1).max(4000),
  kind: z.enum(CASE_KINDS),
});

/** Promote (with the admin's edits) or dismiss a candidate. Promoted ones are imported by `npm run eval:import`. */
export async function reviewEvalCase(form: FormData) {
  const { actor, admin } = await ctx();
  const r = Review.parse({
    id: form.get("id"),
    decision: form.get("decision"),
    prompt: form.get("prompt"),
    reference: form.get("reference"),
    kind: form.get("kind"),
  });
  await admin
    .from("eval_candidates")
    .update(
      r.decision === "promoted"
        ? { status: "promoted", prompt: r.prompt, reference: r.reference, kind: r.kind }
        : { status: "dismissed" },
    )
    .eq("id", r.id);
  await audit(admin, actor, `eval_candidate.${r.decision}`, "eval_candidate", String(r.id));
  revalidatePath(PATH);
}
