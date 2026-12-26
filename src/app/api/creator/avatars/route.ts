import { NextResponse } from "next/server";
import { z } from "zod";
import { buildAvatarPrompt, UnsafeAvatarPromptError } from "@/lib/avatar-prompt";
import { checkDraft } from "@/lib/creator/rules";
import { draftSchema } from "@/lib/creator/schema";
import { creatorError, CreatorError, limits, rateLimit, requireCreator } from "@/lib/creator/server";
import { generateImages } from "@/lib/images";

export const maxDuration = 60;

const SUBJECT = { female: "woman", male: "man", nonbinary: "person" } as const;

/** Every user-made tutor is painted as a professional educator: adult, fully clothed, at work. */
const EDUCATOR =
  "a professional educator and tutor, warm intelligent expression, smart professional clothing, fully clothed";
const EDUCATOR_SETTING = "in a study, library or lab, tasteful and professional";

/** Four portrait options for the tutor draft. */
export async function POST(request: Request) {
  try {
    const creator = await requireCreator();
    rateLimit(limits.avatars, creator.userId);
    const parsed = z.object({ draft: draftSchema }).safeParse(await request.json().catch(() => null));
    if (!parsed.success) throw new CreatorError("Invalid request.", 400);
    const d = parsed.data.draft;

    const problems = checkDraft(d);
    if (problems.length) throw new CreatorError(problems[0], 422, { problems });

    const prompt = buildAvatarPrompt({
      name: d.name,
      age: d.age ?? undefined,
      category: d.category,
      look: {
        subject: SUBJECT[d.gender],
        look: `${EDUCATOR}, ${d.visualPrompt}, ${EDUCATOR_SETTING}`,
        ageText: d.age ? `${d.age}-year-old` : "adult",
      },
    });
    const images = await generateImages({ prompt, count: 4 });
    return NextResponse.json({ urls: images.map((i) => i.url) });
  } catch (e) {
    if (e instanceof UnsafeAvatarPromptError)
      return NextResponse.json({ error: "That look isn't allowed." }, { status: 422 });
    return creatorError(e);
  }
}
