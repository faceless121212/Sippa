import { describe, expect, it } from "vitest";
import { base64Bytes, fitWithin, parseDataUrl } from "./image-downscale";

describe("fitWithin", () => {
  it("scales the long side down to the max, keeping the ratio", () => {
    expect(fitWithin(4000, 3000)).toEqual({ width: 1600, height: 1200 });
    expect(fitWithin(3000, 4000)).toEqual({ width: 1200, height: 1600 });
  });
  it("never upscales small images", () => {
    expect(fitWithin(800, 600)).toEqual({ width: 800, height: 600 });
  });
  it("keeps at least one pixel and rejects empty images", () => {
    expect(fitWithin(10000, 2)).toEqual({ width: 1600, height: 1 });
    expect(() => fitWithin(0, 10)).toThrow();
  });
});

describe("base64 helpers", () => {
  it("counts decoded bytes with padding", () => {
    expect(base64Bytes(btoa("abc"))).toBe(3);
    expect(base64Bytes(btoa("ab"))).toBe(2);
    expect(base64Bytes(btoa("a"))).toBe(1);
  });
  it("parses image data URLs only", () => {
    expect(parseDataUrl("data:image/jpeg;base64,QUJD")).toEqual({ mediaType: "image/jpeg", base64: "QUJD" });
    expect(parseDataUrl("data:text/html;base64,QUJD")).toBeNull();
    expect(parseDataUrl("data:image/png;base64,<script>")).toBeNull();
  });
});
