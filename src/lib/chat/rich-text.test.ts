import { describe, expect, it } from "vitest";
import { parseRichText } from "./rich-text";

describe("parseRichText", () => {
  it("keeps plain text and *actions*", () => {
    expect(parseRichText("Hello *smiles* there")).toEqual([
      { type: "text", text: "Hello " },
      { type: "action", text: "smiles" },
      { type: "text", text: " there" },
    ]);
  });

  it("finds inline and display math", () => {
    expect(parseRichText("So $a^2 + b^2 = c^2$, and $$E = mc^2$$")).toEqual([
      { type: "text", text: "So " },
      { type: "math", tex: "a^2 + b^2 = c^2", display: false },
      { type: "text", text: ", and " },
      { type: "math", tex: "E = mc^2", display: true },
    ]);
    expect(parseRichText("$x$")).toEqual([{ type: "math", tex: "x", display: false }]);
  });

  it("leaves prices alone", () => {
    expect(parseRichText("It costs $5 to $10.")).toEqual([{ type: "text", text: "It costs $5 to $10." }]);
    expect(parseRichText("Plus is $4.99/month")).toEqual([{ type: "text", text: "Plus is $4.99/month" }]);
  });

  it("doesn't treat * inside math as an action", () => {
    expect(parseRichText("$a * b * c$")).toEqual([{ type: "math", tex: "a * b * c", display: false }]);
  });

  it("renders fenced and inline code, never math inside code", () => {
    expect(parseRichText("Try `x = $y$`:\n```python\nprint(2 * 3)\n```")).toEqual([
      { type: "text", text: "Try " },
      { type: "inlineCode", text: "x = $y$" },
      { type: "text", text: ":\n" },
      { type: "code", lang: "python", text: "print(2 * 3)" },
    ]);
  });

  it("leaves unclosed markers (mid-stream) as text", () => {
    expect(parseRichText("Here: $$x^2")).toEqual([{ type: "text", text: "Here: $$x^2" }]);
    expect(parseRichText("```js\nlet a")).toEqual([{ type: "text", text: "```js\nlet a" }]);
  });
});
