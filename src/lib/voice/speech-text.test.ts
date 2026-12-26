import { describe, expect, it } from "vitest";
import { hashId, latexToSpeech, pickVoice, speechChunks, stripMarkdown } from "./speech-text";

describe("latexToSpeech", () => {
  it("reads fractions, powers and roots", () => {
    expect(latexToSpeech("\\frac{a}{b}")).toBe("a over b");
    expect(latexToSpeech("x^2 + y^3 = z^n")).toBe("x squared plus y cubed equals z to the power n");
    expect(latexToSpeech("\\sqrt{2}")).toBe("square root of 2");
    expect(latexToSpeech("\\sqrt[3]{8}")).toBe("cube root of 8");
    expect(latexToSpeech("e^{i\\pi}")).toBe("e to the power i pi");
  });
  it("reads Greek letters and operators", () => {
    expect(latexToSpeech("2\\pi r")).toBe("2 pi r");
    expect(latexToSpeech("F = m \\cdot a")).toBe("F equals m times a");
    expect(latexToSpeech("\\Delta x \\times \\lambda")).toBe("capital delta x times lambda");
    expect(latexToSpeech("v_0")).toBe("v sub 0");
  });
  it("nests", () => {
    expect(latexToSpeech("\\frac{\\sqrt{x}}{2}")).toBe("square root of x over 2");
    expect(latexToSpeech("\\frac12")).toBe("1 over 2");
  });
});

describe("stripMarkdown", () => {
  it("removes formatting and converts math", () => {
    const s = stripMarkdown("## Step 1\n**Area** is \\(\\pi r^2\\).\n- one\n- *two*");
    expect(s).toBe("Step 1\nArea is pi r squared.\none\ntwo");
  });
  it("skips code blocks and roleplay actions", () => {
    expect(stripMarkdown("*smiles* Look:\n```py\nprint(1)\n```\nDone")).toBe(
      "Look:\n(see the code on screen)\nDone",
    );
  });
  it("handles display math and links", () => {
    expect(stripMarkdown("\\[E = mc^2\\] see [docs](http://x)")).toBe("E equals mc squared. see docs");
  });
});

describe("pickVoice", () => {
  const voices = [
    { name: "Samantha", lang: "en-US" },
    { name: "Daniel", lang: "en-GB" },
    { name: "Alex", lang: "en-US" },
    { name: "Amelie", lang: "fr-FR" },
    { name: "Kate", lang: "en-GB" },
  ];
  it("is deterministic and English-only", () => {
    const a = pickVoice(voices, "hypatia");
    expect(a).toEqual(pickVoice([...voices].reverse(), "hypatia"));
    expect(a?.lang.startsWith("en")).toBe(true);
  });
  it("prefers British voices for British tutors", () => {
    for (const id of ["isaac-newton", "michael-faraday", "alan-turing"])
      expect(pickVoice(voices, id)?.lang).toBe("en-GB");
  });
  it("falls back when there are no English voices", () => {
    expect(pickVoice([{ name: "Amelie", lang: "fr-FR" }], "x")?.name).toBe("Amelie");
    expect(pickVoice([], "x")).toBeNull();
  });
  it("hashes stably", () => {
    expect(hashId("abc")).toBe(hashId("abc"));
    expect(hashId("abc")).not.toBe(hashId("abd"));
  });
});

describe("speechChunks", () => {
  it("keeps sentences together under the limit", () => {
    const chunks = speechChunks("One. Two! Three? " + "word ".repeat(100), 60);
    expect(chunks[0]).toBe("One. Two! Three?");
    expect(chunks.every((c) => c.length <= 60)).toBe(true);
  });
});
