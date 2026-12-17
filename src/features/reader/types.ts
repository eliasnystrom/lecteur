/**
 * Semantic names for reader-card palettes. The persisted values remain color
 * tokens so existing saved texts continue to load.
 */
export const READER_TEXT_MOODS = {
  calm: "sage",
  reflective: "blue",
  warm: "rose",
} as const;

export type ReaderTextMood = (typeof READER_TEXT_MOODS)[keyof typeof READER_TEXT_MOODS];

export function isReaderTextMood(value: unknown): value is ReaderTextMood {
  return Object.values(READER_TEXT_MOODS).some((mood) => mood === value);
}

export interface ReaderText {
  author: string;
  description: string;
  difficulty: string;
  id: string;
  mood: ReaderTextMood;
  paragraphs: string[];
  title: string;
}

export interface SelectedWord {
  sentence: string;
  tokenId: string;
  word: string;
}

export interface SavedTextDraft {
  content: string;
  title: string;
}

export type TextSize = "small" | "medium" | "large";
export type WorkspaceView = "library" | "reader" | "vocabulary";
