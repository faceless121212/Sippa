import { describe, expect, it } from "vitest";
import { MAX_FIRST_REPLY } from "@/lib/quiz-start";
import { subjects } from "@/config/subjects";
import { tutorStarters } from "./starters";

describe("tutorStarters", () => {
  it("leads with the tutor's own work, then subject questions, at most four", () => {
    const q = tutorStarters("physics", ["Laws of motion", "Calculus"]);
    expect(q[0]).toBe("How did you come up with laws of motion?");
    expect(tutorStarters("math", ["Euler's identity"])[0]).toBe("How did you come up with Euler's identity?");
    expect(q).toHaveLength(4);
  });
  it("has subject questions for every subject, short enough to send as a first message", () => {
    for (const s of subjects) {
      const q = tutorStarters(s.id);
      expect(q.length).toBe(3);
      for (const x of q) expect(x.length).toBeLessThanOrEqual(MAX_FIRST_REPLY);
    }
  });
});
