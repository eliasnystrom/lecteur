import type { PersistState } from "redux-persist";

import { isReaderTextMood, type ReaderText } from "@/features/reader/types";
import type { WordStatuses } from "@/features/vocabulary/types";
import type { ThemePreference } from "@/shared/types";

interface PersistedAppState {
  _persist: PersistState;
  reader: { customTexts: ReaderText[] };
  theme: { preference: ThemePreference };
  vocabulary: { statuses: WordStatuses };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isReaderText(value: unknown): value is ReaderText {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.author === "string" &&
    typeof value.description === "string" &&
    typeof value.difficulty === "string" &&
    isReaderTextMood(value.mood) &&
    Array.isArray(value.paragraphs) &&
    value.paragraphs.every(paragraph => typeof paragraph === "string")
  );
}

export function isPersistedAppState(value: unknown): value is PersistedAppState {
  const metadata: unknown = isRecord(value) ? Reflect.get(value, "_persist") : null;
  if (
    !isRecord(value) ||
    !isRecord(metadata) ||
    !isRecord(value.reader) ||
    !isRecord(value.theme) ||
    !isRecord(value.vocabulary)
  ) {
    return false;
  }

  const { preference } = value.theme;
  const { statuses } = value.vocabulary;

  return (
    typeof metadata.version === "number" &&
    typeof metadata.rehydrated === "boolean" &&
    Array.isArray(value.reader.customTexts) &&
    value.reader.customTexts.every(isReaderText) &&
    (preference === "light" || preference === "system" || preference === "dark") &&
    isRecord(statuses) &&
    Object.values(statuses).every(status => status === "learning" || status === "known")
  );
}
