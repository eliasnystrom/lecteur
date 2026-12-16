export function normalizeWord(word: string): string {
  return word.toLocaleLowerCase("fr").replaceAll("’", "'");
}
