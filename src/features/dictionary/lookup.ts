import { normalizeWord } from "@/features/tokenizer";

import type { Dictionary, WordDefinition } from "./types";

export function lookup(dictionary: Dictionary, word: string): WordDefinition | null {
  return dictionary[normalizeWord(word)] ?? null;
}
