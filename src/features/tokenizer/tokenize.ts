import type { ReaderParagraph, ReaderToken } from "./types";

// Matches Unicode words with internal apostrophes or hyphens.
const WORD_TOKEN_PATTERN = /[\p{L}]+(?:['’-][\p{L}]+)*/gu;

export function countWords(text: string): number {
  const matches = text.match(WORD_TOKEN_PATTERN);
  return matches?.length ?? 0;
}

export function tokenizeParagraph(paragraph: ReaderParagraph): ReaderToken[] {
  const tokens: ReaderToken[] = [];
  let cursor = 0;

  for (const match of paragraph.content.matchAll(WORD_TOKEN_PATTERN)) {
    const [word] = match;
    if (!word) {
      continue;
    }

    const { index: start } = match;

    if (start > cursor) {
      tokens.push({
        id: `${paragraph.id}-text-${cursor}`,
        isWord: false,
        value: paragraph.content.slice(cursor, start),
      });
    }

    tokens.push({
      id: `${paragraph.id}-word-${start}`,
      isWord: true,
      value: word,
    });
    cursor = start + word.length;
  }

  if (cursor < paragraph.content.length) {
    tokens.push({
      id: `${paragraph.id}-text-${cursor}`,
      isWord: false,
      value: paragraph.content.slice(cursor),
    });
  }

  return tokens;
}
