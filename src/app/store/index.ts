import { combineReducers, configureStore, type Middleware } from "@reduxjs/toolkit";
import {
  persistReducer,
  persistStore,
  type PersistConfig,
  type Persistor,
  type PersistPartial,
  type Storage,
} from "redux-persist";

import { workspaceReducer } from "@/app/workspaceSlice";
import { readerReducer } from "@/features/reader/readerSlice";
import { vocabularyReducer } from "@/features/vocabulary/vocabularySlice";
import { themeReducer } from "@/shared/hooks/themeSlice";

import { migrateAppState, PERSIST_VERSION } from "./migrations";
import {
  isFailedRehydrate,
  PERSIST_KEY,
  persistenceActions,
  persistenceReducer,
} from "./persistenceSlice";

const rootReducer = combineReducers({
  persistence: persistenceReducer,
  reader: readerReducer,
  theme: themeReducer,
  vocabulary: vocabularyReducer,
  workspace: workspaceReducer,
});

export type RootState = ReturnType<typeof rootReducer> & PersistPartial;
export type AppStore = ReturnType<typeof configureStore<RootState>>;
export type AppDispatch = AppStore["dispatch"];

export const browserStorage: Storage = {
  getItem: key => window.localStorage.getItem(key),
  removeItem: key => window.localStorage.removeItem(key),
  setItem: (key, value: string) => window.localStorage.setItem(key, value),
};

function checkedStorage(storage: Storage): Storage {
  return {
    getItem: async key => {
      const value: unknown = await storage.getItem(key);
      if (value !== null && (typeof value !== "string" || value.length === 0)) {
        throw new Error("Saved reading data is invalid.");
      }
      return value;
    },
    removeItem: async key => {
      await storage.removeItem(key);
    },
    setItem: async (key, value: string) => {
      await storage.setItem(key, value);
    },
  };
}

export function createAppStore(storage: Storage = browserStorage): {
  store: AppStore;
  persistor: Persistor;
} {
  const controls: { persistor?: Persistor; store?: AppStore } = {};
  const stopOnLoadFailure: Middleware = () => next => action => {
    const result = next(action);
    if (isFailedRehydrate(action)) {
      controls.persistor?.pause();
    }
    return result;
  };
  const config: PersistConfig<ReturnType<typeof rootReducer>> = {
    allowlist: ["reader", "theme", "vocabulary"],
    key: PERSIST_KEY,
    migrate: migrateAppState,
    storage: checkedStorage(storage),
    version: PERSIST_VERSION,
    writeFailHandler: (error: unknown) => {
      if (!controls.store) {
        throw error;
      }
      const message = Error.isError(error) ? error.message : String(error);
      controls.store.dispatch(persistenceActions.writeFailed(message));
    },
  };
  const store = configureStore({
    reducer: persistReducer(config, rootReducer),
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(stopOnLoadFailure),
  });
  controls.store = store;
  const persistor = persistStore(store);
  controls.persistor = persistor;
  return { store, persistor };
}
