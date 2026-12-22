import { createSlice, isAction, type PayloadAction, type UnknownAction } from "@reduxjs/toolkit";
import { REHYDRATE } from "redux-persist";

export const PERSIST_KEY = "lecteur";

interface PersistenceState {
  loadStatus: "loading" | "ready" | "failed";
  writeError: string | undefined;
}

const initialState: PersistenceState = {
  loadStatus: "loading",
  writeError: undefined,
};

export function isFailedRehydrate(action: unknown): action is UnknownAction {
  return (
    isAction(action) &&
    action.type === REHYDRATE &&
    "key" in action &&
    action.key === PERSIST_KEY &&
    "err" in action &&
    Boolean(action.err)
  );
}

const persistenceSlice = createSlice({
  initialState,
  name: "persistence",
  reducers: {
    writeFailed(state, action: PayloadAction<string>) {
      state.writeError = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addMatcher(
      (action: UnknownAction) => action.type === REHYDRATE && action.key === PERSIST_KEY,
      (state, action) => {
        if (isFailedRehydrate(action)) {
          state.loadStatus = "failed";
        } else if (state.loadStatus !== "failed") {
          state.loadStatus = "ready";
        }
      },
    );
  },
});

export const persistenceActions = persistenceSlice.actions;
export const persistenceReducer = persistenceSlice.reducer;
