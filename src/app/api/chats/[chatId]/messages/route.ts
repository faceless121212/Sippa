import { z } from "zod";
import { pricing } from "@/config/site";
import { errorResponse, limitResponse } from "@/lib/chat/route-helpers";
import {
  ChatError,
  consumeAllowance,
  loadChatContext,
  MAX_MESSAGE_CHARS,
  screenUserMessage,
  streamReply,
} from "@/lib/chat/service";
import { isStemCharacter } from "@/config/subjects";
import { homeworkMessageText } from "@/lib/tutor/harness-core";
import { extractHomework } from "@/lib/tutor/homework";

export const maxDuration = 60;

/** ~1.5 MB of JPEG as base64 (the client shrinks photos before sending). */
const MAX_IMAGE_B64 = 2_100_000;

const bodySchema = z
  .object({
    content: z.string().trim().max(MAX_MESSAGE_CHARS).default(""),
    useBeans: z.boolean().optional(),
    image: z
      .object({
        base64: z
          .string()
          .max(MAX_IMAGE_B64)
          .regex(/^[A-Za-z0-9+/]+=*$/),
        mediaType: z.enum(["image/jpeg", "image/png", "image/webp"]),
      })
      .optional(),
  })
  .refine((b) => b.content.length > 0 || b.image, "Write a message or add a photo.");

/** Send a message (optionally with a homework photo) and stream the tutor's reply (NDJSON). */
export async function POST(request: Request, { params }: { params: Promise<{ chatId: string }> }) {
  try {
    const ctx = await loadChatContext((await params).chatId);
    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success)
      throw new ChatError("Message must be 1–4000 characters, or a photo under 1.5 MB.", 400);
    const { image, useBeans } = parsed.data;
    if (image && !isStemCharacter({ category: ctx.character.category, tags: ctx.character.tags }))
      throw new ChatError("Photos are for homework help with tutors.", 400);

    // Screen what the learner typed before spending a vision call on the photo.
    if (parsed.data.content) {
      const screened = await screenUserMessage(ctx, parsed.data.content, request.headers);
      if (screened) return screened;
    }

    const remaining = await consumeAllowance(ctx, useBeans);
    if (remaining && typeof remaining === "object")
      return limitResponse(pricing.freeMessagesPerDay, remaining.beans);

    // A photo becomes text (problem + the learner's working) so history, planner and checker
    // work from it; the image itself is passed to the tutor for this reply and not stored.
    let content = parsed.data.content;
    if (image) {
      const extracted = await extractHomework(image, content, request.signal).catch((e) => {
        console.error("homework photo:", e);
        return null;
      });
      content = homeworkMessageText(content, extracted);
    }

    const { data: saved, error } = await ctx.admin
      .from("messages")
      .insert({ chat_id: ctx.chat.id, role: "user", content })
      .select("id")
      .single();
    if (error) throw error;
    ctx.chat.message_count += 1;

    return streamReply(ctx, {
      lastUserText: content,
      userMessageId: saved.id,
      remaining,
      signal: request.signal,
      image,
    });
  } catch (e) {
    return errorResponse(e);
  }
}
