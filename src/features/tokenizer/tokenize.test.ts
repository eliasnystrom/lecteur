import { describe, expect, it } from "vitest";
import { countWords, tokenizeParagraph } from "./tokenize";

describe("tokenizeParagraph", () => {
  it("keeps apostrophes inside French words", () => {
    const tokens = tokenizeParagraph({
      content: "Aujourd’hui, l’été commence.",
      id: "paragraph-1",
    });

    expect(tokens.filter((token) => token.isWord).map((token) => token.value)).toEqual([
      "Aujourd’hui",
      "l’été",
      "commence",
    ]);
  });

  it("preserves punctuation and stable token identities", () => {
    const tokens = tokenizeParagraph({
      content: "Bonjour, monde!",
      id: "paragraph-2",
    });

    expect(tokens.map((token) => token.value)).toEqual(["Bonjour", ", ", "monde", "!"]);
    expect(tokens.map((token) => token.id)).toEqual([
      "paragraph-2-word-0",
      "paragraph-2-text-7",
      "paragraph-2-word-9",
      "paragraph-2-text-14",
    ]);
  });
});

describe("countWords", () => {
  it("counts words with apostrophes as one word", () => {
    expect(countWords("C’est l’heure de lire.")).toBe(4);
  });
});
