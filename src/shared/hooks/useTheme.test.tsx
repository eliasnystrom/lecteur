import { act, renderHook, waitFor } from "@testing-library/react";
import type { PropsWithChildren, ReactElement } from "react";
import { Provider } from "react-redux";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createAppStore } from "@/app/store";
import type { ThemePreference } from "@/shared/types";
import { createMemoryStorage, serializedFixture } from "@/test/persistedStorage";

import { useTheme } from "./useTheme";

const DARK_COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)";

async function renderTheme(preference: ThemePreference): Promise<{
  result: ReturnType<typeof renderHook<ReturnType<typeof useTheme>, unknown>>["result"];
  flush: () => Promise<void>;
  clearWrites: () => void;
  hasWrites: () => boolean;
}> {
  const { storage } = createMemoryStorage(serializedFixture({ preference }));
  const setItem = vi.spyOn(storage, "setItem");
  const { store, persistor } = createAppStore(storage);

  function ReduxWrapper({ children }: PropsWithChildren): ReactElement {
    return <Provider store={store}>{children}</Provider>;
  }

  const { result } = renderHook(() => useTheme(), { wrapper: ReduxWrapper });
  await waitFor(() => expect(store.getState().persistence.loadStatus).toBe("ready"));
  await persistor.flush();
  return {
    result,
    flush: async () => {
      await persistor.flush();
    },
    clearWrites: () => {
      setItem.mockClear();
    },
    hasWrites: () => setItem.mock.calls.length > 0,
  };
}

function installSystemTheme(initiallyDark: boolean): {
  setDark: (isDark: boolean) => void;
} {
  let isDark = initiallyDark;
  const mediaQuery = window.matchMedia(DARK_COLOR_SCHEME_QUERY);

  Object.defineProperty(mediaQuery, "matches", {
    configurable: true,
    get: () => isDark,
  });
  vi.spyOn(window, "matchMedia").mockImplementation(query => {
    expect(query).toBe(DARK_COLOR_SCHEME_QUERY);
    return mediaQuery;
  });

  return {
    setDark(nextIsDark) {
      isDark = nextIsDark;
      mediaQuery.dispatchEvent(new Event("change"));
    },
  };
}

beforeEach(() => {
  delete document.documentElement.dataset.theme;
  document.documentElement.style.colorScheme = "";
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useTheme persistence", () => {
  it("loads and applies a persisted explicit preference", async () => {
    const { result } = await renderTheme("dark");

    expect(result.current.preference).toBe("dark");
    expect(result.current.resolvedTheme).toBe("dark");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
  }, 10_000);
});

describe("useTheme system observation", () => {
  it("tracks system theme changes without rewriting the stored preference", async () => {
    const systemTheme = installSystemTheme(false);
    const { result, flush, clearWrites, hasWrites } = await renderTheme("system");
    clearWrites();

    expect(result.current.resolvedTheme).toBe("light");
    act(() => systemTheme.setDark(true));
    await flush();

    expect(result.current.resolvedTheme).toBe("dark");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
    expect(hasWrites()).toBe(false);
  }, 10_000);

  it("keeps an explicit preference when the system theme changes", async () => {
    const systemTheme = installSystemTheme(true);
    const { result } = await renderTheme("light");

    act(() => systemTheme.setDark(false));
    expect(result.current.resolvedTheme).toBe("light");
    expect(document.documentElement).toHaveAttribute("data-theme", "light");

    act(() => result.current.setPreference("dark"));
    expect(result.current.preference).toBe("dark");
    expect(result.current.resolvedTheme).toBe("dark");
  }, 10_000);

  it("falls back to light when system theme observation is unavailable", async () => {
    vi.stubGlobal("matchMedia", null);
    const { result } = await renderTheme("system");

    expect(result.current.resolvedTheme).toBe("light");
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  }, 10_000);
});
