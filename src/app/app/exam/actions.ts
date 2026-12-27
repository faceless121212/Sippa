"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdult } from "@/lib/auth";
import { EXAM_IDS } from "@/lib/exam/exams";
import type { ExamResult } from "@/lib/exam/mark";
import { Answers } from "@/lib/exam/paper";
import { createAttempt, ExamError, submitAttempt } from "@/lib/exam/server";
import { createRateLimiter } from "@/lib/rate-limit";

/** Starting writes a paper with the model; the daily cap is the real guard, this stops bursts. */
const startLimited = createRateLimiter({ limit: 6, windowMs: 10 * 60_000 });
const submitLimited = createRateLimiter({ limit: 20, windowMs: 10 * 60_000 });

const ExamId = z.enum(EXAM_IDS);

/** "Start paper": writes a new practice paper and opens it. Errors come back on the exam list. */
export async function startExam(form: FormData) {
  const viewer = await requireAdult("/app/exam");
  const exam = ExamId.safeParse(form.get("exam"));
  if (!exam.success) redirect("/app/exam");
  if (!startLimited(viewer.user.id)) redirect(`/app/exam?e=${exam.data}&error=busy`);
  let id: string;
  try {
    id = await createAttempt(viewer.user.id, viewer.profile?.plan, exam.data);
  } catch (e) {
    const code = e instanceof ExamError && e.status === 429 ? "limit" : "failed";
    if (code === "failed") console.error("start exam:", e);
    redirect(`/app/exam?e=${exam.data}&error=${code}`);
  }
  redirect(`/app/exam/${id}`);
}

export async function submitExam(
  attemptId: string,
  answers: unknown,
): Promise<{ ok: true; result: ExamResult } | { ok: false; error: string }> {
  const viewer = await requireAdult(`/app/exam/${attemptId}`);
  const id = z.string().uuid().safeParse(attemptId);
  const parsed = Answers.safeParse(answers);
  if (!id.success || !parsed.success) return { ok: false, error: "Invalid answers." };
  if (!submitLimited(viewer.user.id))
    return { ok: false, error: "Too many requests. Try again in a minute." };
  try {
    return { ok: true, result: await submitAttempt(viewer.user.id, id.data, parsed.data) };
  } catch (e) {
    if (e instanceof ExamError) return { ok: false, error: e.message };
    console.error("submit exam:", e);
    return {
      ok: false,
      error: "Couldn't mark your paper. Your answers are saved on this device: try again.",
    };
  }
}
