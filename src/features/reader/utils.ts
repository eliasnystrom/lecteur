import { countWords, type ReaderParagraph } from "@/features/tokenizer";
import { READER_TEXT_MOODS, type ReaderText, type SavedTextDraft } from "./types";

function hashText(value: string): number {
  let hash = 0;

  for (const character of value) {
    hash = (hash * 31 + (character.codePointAt(0) ?? 0)) % 2_147_483_647;
  }

  return hash;
}

export function wordCount(text: ReaderText): number {
  return countWords(text.paragraphs.join(" "));
}

export function readingTime(text: ReaderText): number {
  return Math.max(1, Math.ceil(wordCount(text) / 180));
}

export function getReaderParagraphs(text: ReaderText): ReaderParagraph[] {
  const occurrences = new Map<string, number>();

  return text.paragraphs.map((content) => {
    const occurrence = (occurrences.get(content) ?? 0) + 1;
    occurrences.set(content, occurrence);

    return {
      content,
      id: `${text.id}-${hashText(content)}-${occurrence}`,
    };
  });
}

export function createCustomText(draft: SavedTextDraft): ReaderText {
  const paragraphs = draft.content
    .split(/\n\s*\n/u)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const [firstParagraph = draft.content] = paragraphs;
  const description =
    firstParagraph.length > 112 ? `${firstParagraph.slice(0, 109).trim()}…` : firstParagraph;

  return {
    author: "Your text",
    description,
    difficulty: "Imported",
    id: `custom-${Date.now()}`,
    mood: READER_TEXT_MOODS.reflective,
    paragraphs,
    title: draft.title,
  };
}
