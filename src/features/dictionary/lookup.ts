import { normalizeWord } from "@/features/tokenizer";

import type { Dictionary, WordDefinition } from "./types";

export function lookup(dictionary: Dictionary, word: string): WordDefinition | undefined {
  return dictionary[normalizeWord(word)];
}
