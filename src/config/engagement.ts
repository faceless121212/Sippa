import type { CategoryId } from "./categories";

// ───────────── Progress levels (stored as "bond" XP) ─────────────

export const XP = {
  message: 1,
  perFlowerGifted: 2,
  sceneStart: 3,
} as const;

type Level = { level: number; minXp: number; names: Record<CategoryId, string> };

export const LEVELS: Level[] = [
  { level: 1, minXp: 0, names: { lover: "Stranger", friend: "New face", famous: "Newcomer" } },
  { level: 2, minXp: 20, names: { lover: "Acquaintance", friend: "Buddy", famous: "Learner" } },
  { level: 3, minXp: 60, names: { lover: "Crush", friend: "Friend", famous: "Student" } },
  { level: 4, minXp: 150, names: { lover: "Sweetheart", friend: "Close friend", famous: "Apprentice" } },
  { level: 5, minXp: 300, names: { lover: "Soulmate", friend: "Best friend", famous: "Scholar" } },
];

export function bondLevel(xp: number, category: CategoryId) {
  const current = [...LEVELS].reverse().find((l) => xp >= l.minXp) ?? LEVELS[0];
  const next = LEVELS.find((l) => l.level === current.level + 1) ?? null;
  const progress = next ? (xp - current.minXp) / (next.minXp - current.minXp) : 1;
  return {
    level: current.level,
    name: current.names[category],
    xp,
    nextAt: next?.minXp ?? null,
    nextName: next?.names[category] ?? null,
    progress: Math.max(0, Math.min(1, progress)),
  };
}

/** Tone hint for the chat prompt: tutors get a little more familiar as you study together. */
export function bondPromptNote(level: number, category: CategoryId): string | null {
  if (level <= 1) return null;
  const familiarity = [
    "",
    "",
    "You've had a few sessions together — be a little more familiar.",
    "You've studied together often — refer back to topics you've covered and build on them.",
    "You know this learner's strengths well — pitch explanations at their level and stretch them.",
    "This is a long-standing student — be direct, ambitious and encouraging (still following every rule).",
  ][level];
  void category;
  return familiarity;
}

// ───────────── Gifts (legacy; no UI since the STEM pivot) ─────────────

export const GIFTS = [
  { size: 5, label: "Single bloom", emoji: "🌷" },
  { size: 20, label: "Bouquet", emoji: "💐" },
  { size: 50, label: "Grand bouquet", emoji: "🌸" },
] as const;
export type GiftSize = (typeof GIFTS)[number]["size"];

// ───────────── Daily check-in ─────────────

export const CHECKIN = { daily: 5, streakBonus: 30, streakLength: 7 } as const;

/** Streak after checking in today, given yesterday's streak (0 if missed). */
export function nextStreak(yesterdayStreak: number | null) {
  return (yesterdayStreak ?? 0) + 1;
}

export function checkinReward(streak: number) {
  const bonus = streak % CHECKIN.streakLength === 0 ? CHECKIN.streakBonus : 0;
  return { daily: CHECKIN.daily, bonus, total: CHECKIN.daily + bonus };
}

// ───────────── Scene starters ─────────────

export type Scene = { id: string; title: string; emoji: string; prompt: string; minLevel: number };

export const SCENES: Record<CategoryId, Scene[]> = {
  lover: [
    {
      id: "coffee-date",
      title: "Coffee date",
      emoji: "☕",
      minLevel: 1,
      prompt: "A first coffee date at a cosy café on a quiet afternoon.",
    },
    {
      id: "rainy-walk",
      title: "Rainy walk home",
      emoji: "🌧️",
      minLevel: 1,
      prompt: "Walking home together under one umbrella in the rain.",
    },
    {
      id: "stargazing",
      title: "Rooftop stargazing",
      emoji: "✨",
      minLevel: 3,
      prompt: "Lying on a rooftop at night, naming stars and talking about dreams.",
    },
    {
      id: "weekend-away",
      title: "Weekend getaway",
      emoji: "🧳",
      minLevel: 4,
      prompt: "A spontaneous weekend trip to a seaside town.",
    },
  ],
  friend: [
    {
      id: "catch-up",
      title: "Catch-up call",
      emoji: "📞",
      minLevel: 1,
      prompt: "A late-evening call to catch up on each other's week.",
    },
    {
      id: "game-night",
      title: "Game night",
      emoji: "🎮",
      minLevel: 1,
      prompt: "A chaotic co-op game night with snacks.",
    },
    {
      id: "road-trip",
      title: "Road trip",
      emoji: "🚗",
      minLevel: 3,
      prompt: "Day one of a road trip with a questionable playlist.",
    },
    {
      id: "heart-to-heart",
      title: "Heart-to-heart",
      emoji: "🫶",
      minLevel: 4,
      prompt: "A quiet late-night heart-to-heart about what really matters.",
    },
  ],
  famous: [
    {
      id: "explain",
      title: "Explain a concept",
      emoji: "💡",
      minLevel: 1,
      prompt:
        "The learner names a concept they find confusing and you explain it step by step, checking understanding as you go.",
    },
    {
      id: "quiz",
      title: "Quiz me",
      emoji: "📝",
      minLevel: 1,
      prompt:
        "A short quiz on the learner's current topic: one question at a time, with feedback after each answer.",
    },
    {
      id: "discovery",
      title: "Your big discovery",
      emoji: "🔭",
      minLevel: 3,
      prompt:
        "You walk the learner through how you made your most famous discovery and the science behind it.",
    },
    {
      id: "lesson",
      title: "Private lesson",
      emoji: "📜",
      minLevel: 4,
      prompt:
        "A private lesson that stretches the learner one level beyond what they know, with a challenge problem at the end.",
    },
  ],
};

export function sceneById(category: CategoryId, id: string) {
  return SCENES[category].find((s) => s.id === id) ?? null;
}
