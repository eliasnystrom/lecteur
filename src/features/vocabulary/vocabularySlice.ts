import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { normalizeWord } from "@/features/tokenizer";

import type { LearningStatus, WordStatuses } from "./types";

interface VocabularyState {
  statuses: WordStatuses;
}

interface SetWordStatusPayload {
  status: LearningStatus | undefined;
  word: string;
}

const initialState: VocabularyState = {
  statuses: {},
};

const vocabularySlice = createSlice({
  initialState,
  name: "vocabulary",
  reducers: {
    wordStatusSet(state, action: PayloadAction<SetWordStatusPayload>) {
      const key = normalizeWord(action.payload.word);

      if (action.payload.status) {
        state.statuses[key] = action.payload.status;
      } else {
        Reflect.deleteProperty(state.statuses, key);
      }
    },
  },
});

export const vocabularyActions = vocabularySlice.actions;
export const vocabularyReducer = vocabularySlice.reducer;
