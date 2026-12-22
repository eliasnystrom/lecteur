import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { ThemePreference } from "@/shared/types";

interface ThemeState {
  preference: ThemePreference;
}

const initialState: ThemeState = {
  preference: "system",
};

const themeSlice = createSlice({
  initialState,
  name: "theme",
  reducers: {
    preferenceSet(state, action: PayloadAction<ThemePreference>) {
      state.preference = action.payload;
    },
  },
});

export const themeActions = themeSlice.actions;
export const themeReducer = themeSlice.reducer;
