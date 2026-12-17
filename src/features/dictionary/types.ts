export interface WordDefinition {
  note?: string;
  partOfSpeech: string;
  pronunciation: string;
  translation: string;
}

export type Dictionary = Readonly<Record<string, WordDefinition>>;
