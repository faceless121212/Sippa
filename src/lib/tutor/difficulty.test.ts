import { describe, expect, it } from "vitest";
import { difficultyNote, type DifficultyRow } from "./difficulty";

const now = new Date("2026-12-26T12:00:00Z");
const at = (minutesAgo: number) => new Date(now.getTime() - minutesAgo * 60_000).toISOString();
const rows = (...levels: ("easy" | "hard")[]): DifficultyRow[] =>
  levels.map((level, i) => ({ level, created_at: at(i) })); // first = newest

describe("difficultyNote", () => {
  it("is null with no or mixed feedback", () => {
    expect(difficultyNote([], now)).toBeNull();
    expect(difficultyNote(rows("easy", "hard", "easy", "hard"), now)).toBeNull();
  });
  it("asks to slow down when mostly hard", () => {
    const n = difficultyNote(rows("hard", "hard", "hard"), now)!;
    expect(n).toMatch(/too hard \(3 recent ratings\)/);
    expect(n).toMatch(/smaller steps/);
  });
  it("asks for a challenge when mostly easy", () => {
    expect(difficultyNote(rows("easy"), now)).toMatch(/too easy \(1 recent rating\)/);
  });
  it("weighs recent taps more", () => {
    expect(difficultyNote(rows("hard", "hard", "easy", "easy"), now)).toMatch(/a bit hard/);
    expect(difficultyNote(rows("easy", "easy", "hard", "hard"), now)).toMatch(/a bit easy/);
  });
  it("ignores old taps and only reads the last 10", () => {
    expect(difficultyNote([{ level: "hard", created_at: "2026-11-01T00:00:00Z" }], now)).toBeNull();
    const many = [
      ...rows("easy", "easy", "easy", "easy", "easy", "easy", "easy", "easy", "easy", "easy"),
      ...Array.from({ length: 5 }, (_, i) => ({ level: "hard" as const, created_at: at(100 + i) })),
    ];
    expect(difficultyNote(many, now)).toMatch(/too easy \(10 recent ratings\)/);
  });
});
