import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { ReaderText } from "./types";

interface ReaderState {
  customTexts: ReaderText[];
}

const initialState: ReaderState = {
  customTexts: [],
};

const readerSlice = createSlice({
  initialState,
  name: "reader",
  reducers: {
    customTextAdded(state, action: PayloadAction<ReaderText>) {
      state.customTexts.unshift(action.payload);
    },
  },
});

export const readerActions = readerSlice.actions;
export const readerReducer = readerSlice.reducer;
