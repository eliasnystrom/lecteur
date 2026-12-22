import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import type { LearningStatus, WordStatuses } from "./types";
import { vocabularyActions } from "./vocabularySlice";

export interface VocabularyStore {
  knownCount: number;
  learningCount: number;
  setStatus: (word: string, status: LearningStatus | undefined) => void;
  statuses: WordStatuses;
}

export function useVocabularyStore(): VocabularyStore {
  const dispatch = useAppDispatch();
  const statuses = useAppSelector(state => state.vocabulary.statuses);
  const { learning: learningStatuses = [], known: knownStatuses = [] } = Object.groupBy(
    Object.values(statuses),
    status => status,
  );

  function setStatus(word: string, status: LearningStatus | undefined): void {
    dispatch(vocabularyActions.wordStatusSet({ status, word }));
  }

  return {
    knownCount: knownStatuses.length,
    learningCount: learningStatuses.length,
    setStatus,
    statuses,
  };
}
