import type { Storage } from "redux-persist";

import type { ReaderText } from "@/features/reader/types";
import type { WordStatuses } from "@/features/vocabulary/types";
import type { ThemePreference } from "@/shared/types";

interface PersistedFixture {
  texts?: ReaderText[];
  statuses?: WordStatuses;
  preference?: ThemePreference;
  version?: number;
}

export function serializedFixture({
  texts = [],
  statuses = {},
  preference = "system",
  version = 0,
}: PersistedFixture = {}): string {
  return JSON.stringify({
    _persist: JSON.stringify({ version, rehydrated: true }),
    reader: JSON.stringify({ customTexts: texts }),
    theme: JSON.stringify({ preference }),
    vocabulary: JSON.stringify({ statuses }),
  });
}

export function createMemoryStorage(initialValue: string | null = null): {
  storage: Storage;
  values: Map<string, string>;
} {
  const values = new Map<string, string>();
  if (initialValue !== null) {
    values.set("persist:lecteur", initialValue);
  }

  const storage: Storage = {
    getItem: key => values.get(key) ?? null,
    removeItem: key => {
      values.delete(key);
    },
    setItem: (key, value: string) => {
      values.set(key, value);
    },
  };
  return { storage, values };
}
