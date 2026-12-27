import { describe, expect, it, vi } from "vitest";
import { minimumAgeFrom } from "@/config/site";

describe("minimumAgeFrom (NEXT_PUBLIC_MIN_AGE)", () => {
  it("defaults to 18 and accepts only whole ages 13–18", () => {
    expect(minimumAgeFrom(undefined)).toBe(18);
    expect(minimumAgeFrom("")).toBe(18);
    expect(minimumAgeFrom("16")).toBe(16);
    expect(minimumAgeFrom("13")).toBe(13);
    expect(minimumAgeFrom("12")).toBe(18);
    expect(minimumAgeFrom("21")).toBe(18);
    expect(minimumAgeFrom("15.5")).toBe(18);
    expect(minimumAgeFrom("abc")).toBe(18);
  });
});

describe("teen mode", () => {
  const today = new Date("2026-12-26T12:00:00Z");

  it("never applies with the default minimum age of 18", async () => {
    const { isTeen, isAdult, ageLabel } = await import("./age");
    expect(isTeen("2010-01-01", today)).toBe(false);
    expect(isAdult("2010-01-01", today)).toBe(false);
    expect(ageLabel()).toBe("18+");
  });

  it("covers 13–17 when the minimum age is lowered to 13", async () => {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_MIN_AGE", "13");
    const { isTeen, isAdult, ageLabel } = await import("./age");
    expect(isAdult("2010-01-01", today)).toBe(true); // 16: passes the sign-up gate
    expect(isTeen("2010-01-01", today)).toBe(true);
    expect(isTeen("2000-01-01", today)).toBe(false); // adult
    expect(isTeen("2015-01-01", today)).toBe(false); // 11: below the minimum, not a teen user
    expect(ageLabel()).toBe("13+");
    vi.unstubAllEnvs();
    vi.resetModules();
  });
});
