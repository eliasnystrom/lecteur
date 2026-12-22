import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { SelectedWord, TextSize } from "@/features/reader";

type TextSizeDirection = "larger" | "smaller";

const TEXT_SIZE_TRANSITIONS = {
  large: { larger: "large", smaller: "medium" },
  medium: { larger: "large", smaller: "small" },
  small: { larger: "medium", smaller: "small" },
} satisfies Record<TextSize, Record<TextSizeDirection, TextSize>>;

export interface WorkspaceState {
  focusMode: boolean;
  isAddingText: boolean;
  mobileSidebarOpen: boolean;
  selectedWord: SelectedWord | undefined;
  showReaderHint: boolean;
  sidebarExpanded: boolean;
  textSize: TextSize;
}

const initialState: WorkspaceState = {
  focusMode: false,
  isAddingText: false,
  mobileSidebarOpen: false,
  selectedWord: undefined,
  showReaderHint: true,
  sidebarExpanded: true,
  textSize: "medium",
};

const workspaceSlice = createSlice({
  initialState,
  name: "workspace",
  reducers: {
    clearSelectedWord(state) {
      state.selectedWord = undefined;
    },
    closeAddText(state) {
      state.isAddingText = false;
    },
    closeMobileSidebar(state) {
      state.mobileSidebarOpen = false;
    },
    collapseSidebar(state) {
      state.sidebarExpanded = false;
    },
    cycleTextSize(state, action: PayloadAction<TextSizeDirection>) {
      state.textSize = TEXT_SIZE_TRANSITIONS[state.textSize][action.payload];
    },
    expandSidebar(state) {
      state.sidebarExpanded = true;
    },
    openAddText(state) {
      state.isAddingText = true;
    },
    openLibrary(state) {
      state.focusMode = false;
      state.mobileSidebarOpen = false;
      state.sidebarExpanded = true;
    },
    openMobileSidebar(state) {
      state.mobileSidebarOpen = true;
      state.sidebarExpanded = true;
    },
    openText(state) {
      state.focusMode = false;
      state.mobileSidebarOpen = false;
      state.showReaderHint = true;
      state.sidebarExpanded = false;
    },
    openVocabulary(state) {
      state.focusMode = false;
      state.mobileSidebarOpen = false;
    },
    selectWord(state, action: PayloadAction<SelectedWord>) {
      state.selectedWord =
        state.selectedWord?.tokenId === action.payload.tokenId ? undefined : action.payload;
      state.focusMode = false;
      state.showReaderHint = false;
    },
    toggleFocus(state) {
      state.focusMode = !state.focusMode;
    },
  },
});

export const workspaceActions = workspaceSlice.actions;
export const workspaceReducer = workspaceSlice.reducer;
