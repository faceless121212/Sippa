"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getGuide } from "@/content/guides";
import { requireAdult } from "@/lib/auth";
import { createChat } from "@/lib/chat/service";
import { guideLesson } from "@/lib/tutor/guide-lesson";
import { lessonOpener, lessonScene, type LessonDay } from "@/lib/tutor/path-core";
import { generatePlan, todayStep } from "@/lib/tutor/path-planner";

const Form = z.discriminatedUnion("source", [
  z.object({ source: z.literal("today") }),
  z.object({ source: z.literal("guide"), slug: z.string().regex(/^[a-z0-9-]{1,80}$/) }),
]);

/** Starts a 5-minute lesson chat: today's step of the learning path, or a guide's topic. */
export async function startLesson(form: FormData) {
  const parsed = Form.safeParse(Object.fromEntries(form));
  if (!parsed.success) redirect("/app");
  const input = parsed.data;
  const next = input.source === "guide" ? `/app/lesson?guide=${input.slug}` : "/app";
  const viewer = await requireAdult(next);

  let day: LessonDay | null = null;
  if (input.source === "today") day = (await todayStep(viewer.user.id))?.day ?? null;
  else {
    const g = getGuide(input.slug);
    day = g ? guideLesson(g) : null;
  }
  if (!day) redirect(input.source === "guide" ? "/guides" : "/app");

  const chatId = await createChat(viewer.user.id, day.tutor_id, {
    prompt: lessonScene(day),
    opener: lessonOpener(day),
  });
  revalidatePath("/app/chats", "layout");
  redirect(`/app/chats/${chatId}`);
}

/** "Plan my week" on Home: writes a fresh 7-day path, then shows today's lesson. */
export async function planMyWeek() {
  const viewer = await requireAdult("/app");
  await generatePlan(viewer.user.id);
  revalidatePath("/app");
}
