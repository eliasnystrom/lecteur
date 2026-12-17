import type { ReaderText } from "@/features/reader";
import type { WordStatuses } from "@/features/vocabulary";
import type { ThemePreference } from "@/shared/types";

export interface StorageBackend {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export interface AppStorage {
  readCustomTexts: () => ReaderText[];
  readThemePreference: () => ThemePreference;
  readWordStatuses: () => WordStatuses;
  storeCustomTexts: (texts: ReaderText[]) => void;
  storeThemePreference: (preference: ThemePreference) => void;
  storeWordStatuses: (statuses: WordStatuses) => void;
}

const THEME_STORAGE_KEY = "lecteur:theme";
const CUSTOM_TEXTS_STORAGE_KEY = "lecteur:texts";
const WORD_STATUSES_STORAGE_KEY = "lecteur:word-statuses";

function isThemePreference(value: unknown): value is ThemePreference {
  return value === "light" || value === "system" || value === "dark";
}

function isReaderText(value: unknown): value is ReaderText {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate: Partial<Record<keyof ReaderText, unknown>> = value;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.author === "string" &&
    typeof candidate.description === "string" &&
    typeof candidate.difficulty === "string" &&
    (candidate.mood === "blue" || candidate.mood === "rose" || candidate.mood === "sage") &&
    Array.isArray(candidate.paragraphs) &&
    candidate.paragraphs.every((paragraph) => typeof paragraph === "string")
  );
}

function isReaderTextList(value: unknown): value is ReaderText[] {
  return Array.isArray(value) && value.every((text) => isReaderText(text));
}

function isWordStatuses(value: unknown): value is WordStatuses {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  return Object.values(value).every((status) => status === "learning" || status === "known");
}

function reportStorageError(message: string, cause: unknown): void {
  const error = new Error(message, { cause });
  window.dispatchEvent(new ErrorEvent("error", { error, message }));
}

function readStoredValue<T>(
  backend: StorageBackend,
  key: string,
  fallback: T,
  isValid: (value: unknown) => value is T,
): T {
  try {
    const stored = backend.getItem(key);
    if (stored === null) {
      return fallback;
    }

    const parsed: unknown = JSON.parse(stored);
    if (isValid(parsed)) {
      return parsed;
    }

    reportStorageError(`Ignoring invalid stored value for "${key}".`, parsed);
  } catch (error) {
    reportStorageError(`Could not read stored value for "${key}".`, error);
  }

  return fallback;
}

function storeValue(backend: StorageBackend, key: string, value: unknown): void {
  try {
    backend.setItem(key, JSON.stringify(value));
  } catch (error) {
    reportStorageError(`Could not save "${key}".`, error);
  }
}

export function createAppStorage(backend: StorageBackend): AppStorage {
  return {
    readCustomTexts: () => readStoredValue(backend, CUSTOM_TEXTS_STORAGE_KEY, [], isReaderTextList),
    readThemePreference: () =>
      readStoredValue(backend, THEME_STORAGE_KEY, "system", isThemePreference),
    readWordStatuses: () => readStoredValue(backend, WORD_STATUSES_STORAGE_KEY, {}, isWordStatuses),
    storeCustomTexts: (texts) => storeValue(backend, CUSTOM_TEXTS_STORAGE_KEY, texts),
    storeThemePreference: (preference) => storeValue(backend, THEME_STORAGE_KEY, preference),
    storeWordStatuses: (statuses) => storeValue(backend, WORD_STATUSES_STORAGE_KEY, statuses),
  };
}

export const localStorageBackend: StorageBackend = {
  getItem: (key) => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value),
};

export const browserAppStorage = createAppStorage(localStorageBackend);
