import { normalizeWord } from "@/features/tokenizer";
import type { AppStorage } from "@/shared/storage";
import { useEffect, useState } from "react";
import type { LearningStatus, WordStatuses } from "./types";

export interface VocabularyStore {
  knownCount: number;
  learningCount: number;
  setStatus: (word: string, status: LearningStatus | null) => void;
  statuses: WordStatuses;
}

function updateWordStatus(
  current: WordStatuses,
  word: string,
  status: LearningStatus | null,
): WordStatuses {
  const key = normalizeWord(word);
  if (status) {
    return { ...current, [key]: status };
  }

  const next = { ...current };
  Reflect.deleteProperty(next, key);
  return next;
}

export function useVocabularyStore(storage: AppStorage): VocabularyStore {
  const [statuses, setStatuses] = useState(storage.readWordStatuses);
  const { learning: learningStatuses = [], known: knownStatuses = [] } = Object.groupBy(
    Object.values(statuses),
    (status) => status,
  );

  useEffect(() => {
    storage.storeWordStatuses(statuses);
  }, [statuses, storage]);

  function setStatus(word: string, status: LearningStatus | null): void {
    setStatuses((current) => updateWordStatus(current, word, status));
  }

  return {
    knownCount: knownStatuses.length,
    learningCount: learningStatuses.length,
    setStatus,
    statuses,
  };
}
