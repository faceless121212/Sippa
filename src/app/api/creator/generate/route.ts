import { NextResponse } from "next/server";
import { CreatorRefusal, generateTutor } from "@/lib/creator/ai";
import { checkDraft } from "@/lib/creator/rules";
import { tutorFromGenerated, tutorIdea, tutorInputSchema } from "@/lib/creator/schema";
import {
  assertCanCreate,
  creatorError,
  CreatorError,
  limits,
  rateLimit,
  requireCreator,
} from "@/lib/creator/server";
import { isMinorSexualContent } from "@/lib/safety/content";

export const maxDuration = 60;

/** Step 2: subject, specialty, level, style and traits → a full tutor draft, checked against the rules. */
export async function POST(request: Request) {
  try {
    const creator = await requireCreator();
    assertCanCreate(creator);
    rateLimit(limits.generate, creator.userId);

    const parsed = tutorInputSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success)
      throw new CreatorError("Pick a subject, level and style, add a specialty and 3–5 traits.", 400);
    const input = parsed.data;
    if (isMinorSexualContent(tutorIdea(input)))
      throw new CreatorError("Sippa never allows content involving minors.", 422);

    const draft = tutorFromGenerated(await generateTutor(input), input);
    const problems = checkDraft(draft);
    if (problems.length) throw new CreatorError(problems[0], 422, { problems });
    return NextResponse.json({ draft });
  } catch (e) {
    if (e instanceof CreatorRefusal) return NextResponse.json({ error: e.message }, { status: 422 });
    return creatorError(e);
  }
}
