import type { Guide } from "./types";
import { aiForLearning } from "./ai-for-learning";
import { bestAiForMath } from "./best-ai-for-math";
import { brilliantReview } from "./brilliant-review";
import { brilliantVsKhanAcademy } from "./brilliant-vs-khan-academy";
import { brilliantAlternatives } from "./brilliant-alternatives";
import { khanAcademyReview } from "./khan-academy-review";
import { chatgptForStudying } from "./chatgpt-for-studying";
import { bestAiForPhysics } from "./best-ai-for-physics";
import { bestAiForChemistry } from "./best-ai-for-chemistry";
import { bestAiForLearningToCode } from "./best-ai-for-learning-to-code";
import { howToGetBetterAtMath } from "./how-to-get-better-at-math";
import { howToStudyPhysics } from "./how-to-study-physics";
import { howToStudyChemistry } from "./how-to-study-chemistry";
import { bestEducationalAppsForAdults } from "./best-educational-apps-for-adults";

/** Every published guide, most important first. Add new guides here. */
export const guides: Guide[] = [
  aiForLearning,
  bestAiForMath,
  brilliantReview,
  brilliantVsKhanAcademy,
  brilliantAlternatives,
  khanAcademyReview,
  chatgptForStudying,
  bestAiForPhysics,
  bestAiForChemistry,
  bestAiForLearningToCode,
  howToGetBetterAtMath,
  howToStudyPhysics,
  howToStudyChemistry,
  bestEducationalAppsForAdults,
];

export const guideSlugs = guides.map((g) => g.slug);

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export const KIND_LABEL: Record<Guide["kind"], string> = {
  review: "Review",
  comparison: "Comparison",
  best: "Best of",
  howto: "How-to",
};
