import { waitFor } from "@testing-library/react";
import type { Storage } from "redux-persist";
import { afterEach, describe, expect, it, vi } from "vitest";

import { workspaceActions } from "@/app/workspaceSlice";
import { readerActions } from "@/features/reader/readerSlice";
import { createCustomText } from "@/features/reader/utils";
import { vocabularyActions } from "@/features/vocabulary/vocabularySlice";
import { themeActions } from "@/shared/hooks/themeSlice";
import { createMemoryStorage, serializedFixture } from "@/test/persistedStorage";

import { createAppStore } from "./index";
import * as migrations from "./migrations";

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("application store persistence", () => {
  it("sets and clears a selected word", async () => {
    const { storage } = createMemoryStorage(serializedFixture());
    const { store } = createAppStore(storage);
    await waitFor(() => expect(store.getState().persistence.loadStatus).toBe("ready"));

    const selectedWord = { sentence: "Bonjour.", tokenId: "bonjour", word: "Bonjour" };
    store.dispatch(workspaceActions.selectWord(selectedWord));
    expect(store.getState().workspace.selectedWord).toEqual(selectedWord);

    store.dispatch(workspaceActions.clearSelectedWord());
    expect(store.getState().workspace.selectedWord).toBeUndefined();

    store.dispatch(workspaceActions.selectWord(selectedWord));
    store.dispatch(workspaceActions.selectWord(selectedWord));
    expect(store.getState().workspace.selectedWord).toBeUndefined();
  });

  it("clears a vocabulary status with undefined", async () => {
    const { storage } = createMemoryStorage(serializedFixture());
    const { store } = createAppStore(storage);
    await waitFor(() => expect(store.getState().persistence.loadStatus).toBe("ready"));

    store.dispatch(vocabularyActions.wordStatusSet({ status: "known", word: "Bonjour" }));
    expect(store.getState().vocabulary.statuses).toEqual({ bonjour: "known" });

    store.dispatch(vocabularyActions.wordStatusSet({ status: undefined, word: "Bonjour" }));
    expect(store.getState().vocabulary.statuses).toEqual({});
  });

  it("round-trips saved domains without persisting the workspace", async () => {
    const savedText = createCustomText({ content: "Bonjour.", title: "Saved" });
    const newText = createCustomText({ content: "Au revoir.", title: "New" });
    const { storage, values } = createMemoryStorage(
      serializedFixture({
        texts: [savedText],
        statuses: { bonjour: "learning" },
        preference: "dark",
      }),
    );
    const { store, persistor } = createAppStore(storage);
    await waitFor(() => expect(store.getState().persistence.loadStatus).toBe("ready"));
    expect(store.getState().reader.customTexts).toEqual([savedText]);

    store.dispatch(workspaceActions.toggleFocus());
    store.dispatch(readerActions.customTextAdded(newText));
    store.dispatch(vocabularyActions.wordStatusSet({ status: "known", word: "Bonjour" }));
    store.dispatch((dispatch, getState) => {
      expect(getState().theme.preference).toBe("dark");
      dispatch(themeActions.preferenceSet("light"));
    });
    await persistor.flush();

    const serialized = values.get("persist:lecteur");
    expect(serialized).toBeDefined();
    const raw: unknown = JSON.parse(serialized ?? "");
    expect(raw).not.toHaveProperty("workspace");
    expect(raw).not.toHaveProperty("persistence");
    expect(raw).toHaveProperty("_persist", JSON.stringify({ version: 0, rehydrated: true }));

    const reloaded = createAppStore(storage);
    await waitFor(() => expect(reloaded.store.getState().persistence.loadStatus).toBe("ready"));
    expect(reloaded.store.getState().reader.customTexts).toEqual([newText, savedText]);
    expect(reloaded.store.getState().theme.preference).toBe("light");
    expect(reloaded.store.getState().vocabulary.statuses).toEqual({ bonjour: "known" });
    expect(reloaded.store.getState().workspace.focusMode).toBe(false);
  });

  it.each([
    ["empty data", ""],
    ["malformed JSON", "{"],
    ["invalid saved state", JSON.stringify({ reader: JSON.stringify({ customTexts: [] }) })],
    ["pre-versioned data", serializedFixture({ version: -1 })],
    ["future version", serializedFixture({ version: 1 })],
    ["fractional version", serializedFixture({ version: 0.5 })],
    [
      "invalid theme",
      JSON.stringify({
        _persist: JSON.stringify({ version: 0, rehydrated: true }),
        reader: JSON.stringify({ customTexts: [] }),
        theme: JSON.stringify({ preference: "invalid" }),
        vocabulary: JSON.stringify({ statuses: {} }),
      }),
    ],
  ])("stops and does not overwrite %s", async (_label, saved) => {
    vi.spyOn(console, "error").mockImplementation(vi.fn());
    const { storage, values } = createMemoryStorage(saved);
    const setItem = vi.spyOn(storage, "setItem");
    const { store, persistor } = createAppStore(storage);

    await waitFor(() => expect(store.getState().persistence.loadStatus).toBe("failed"));
    store.dispatch(themeActions.preferenceSet("dark"));
    await persistor.flush();

    expect(setItem).not.toHaveBeenCalled();
    expect(values.get("persist:lecteur")).toBe(saved);
  });

  it("does not overwrite data when a migration fails", async () => {
    vi.spyOn(console, "error").mockImplementation(vi.fn());
    vi.spyOn(migrations, "migrateAppState").mockRejectedValueOnce(new Error("Migration failed"));
    const saved = serializedFixture({ preference: "dark" });
    const { storage, values } = createMemoryStorage(saved);
    const setItem = vi.spyOn(storage, "setItem");
    const { store, persistor } = createAppStore(storage);

    await waitFor(() => expect(store.getState().persistence.loadStatus).toBe("failed"));
    store.dispatch(themeActions.preferenceSet("light"));
    await persistor.flush();

    expect(setItem).not.toHaveBeenCalled();
    expect(values.get("persist:lecteur")).toBe(saved);
  });

  it("ignores transient slices present in stored data", async () => {
    const saved = JSON.stringify({
      _persist: JSON.stringify({ version: 0, rehydrated: true }),
      reader: JSON.stringify({ customTexts: [] }),
      theme: JSON.stringify({ preference: "system" }),
      vocabulary: JSON.stringify({ statuses: {} }),
      workspace: JSON.stringify({ focusMode: true }),
    });
    const { storage } = createMemoryStorage(saved);
    const { store } = createAppStore(storage);

    await waitFor(() => expect(store.getState().persistence.loadStatus).toBe("ready"));
    expect(store.getState().workspace.focusMode).toBe(false);
    expect(store.getState().workspace.sidebarExpanded).toBe(true);
  });

  it("keeps persistence paused if a timed-out read finishes later", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "error").mockImplementation(vi.fn());
    const read = Promise.withResolvers<string | null>();
    const setItem = vi.fn();
    const storage: Storage = {
      getItem: async () => {
        const value = await read.promise;
        return value;
      },
      removeItem: () => null,
      setItem,
    };
    const { store, persistor } = createAppStore(storage);

    await vi.advanceTimersByTimeAsync(5_000);
    expect(store.getState().persistence.loadStatus).toBe("failed");
    read.resolve(serializedFixture());
    await vi.advanceTimersByTimeAsync(0);
    await persistor.flush();

    expect(store.getState().persistence.loadStatus).toBe("failed");
    expect(setItem).not.toHaveBeenCalled();
  });
});
