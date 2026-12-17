import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { AppStorage } from "@/shared/storage";
import type { ThemePreference } from "@/shared/types";

import { useTheme } from "./useTheme";

const DARK_COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)";

function createStorage(preference: ThemePreference): {
  storage: AppStorage;
  storeThemePreference: ReturnType<typeof vi.fn<(preference: ThemePreference) => void>>;
} {
  const storeThemePreference = vi.fn<(nextPreference: ThemePreference) => void>();

  return {
    storage: {
      readCustomTexts: () => [],
      readThemePreference: () => preference,
      readWordStatuses: () => ({}),
      storeCustomTexts: () => null,
      storeThemePreference,
      storeWordStatuses: () => null,
    },
    storeThemePreference,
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
  it("loads and applies a persisted explicit preference", () => {
    const { storage, storeThemePreference } = createStorage("dark");

    const { result } = renderHook(() => useTheme(storage));

    expect(result.current.preference).toBe("dark");
    expect(result.current.resolvedTheme).toBe("dark");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
    expect(storeThemePreference).toHaveBeenCalledWith("dark");
  }, 10_000);
});

describe("useTheme system observation", () => {
  it("tracks system theme changes without rewriting the stored preference", () => {
    const systemTheme = installSystemTheme(false);
    const { storage, storeThemePreference } = createStorage("system");
    const { result } = renderHook(() => useTheme(storage));

    expect(result.current.resolvedTheme).toBe("light");
    expect(storeThemePreference).toHaveBeenCalledTimes(1);

    act(() => systemTheme.setDark(true));

    expect(result.current.resolvedTheme).toBe("dark");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
    expect(storeThemePreference).toHaveBeenCalledTimes(1);
  }, 10_000);

  it("keeps an explicit preference when the system theme changes", () => {
    const systemTheme = installSystemTheme(true);
    const { storage, storeThemePreference } = createStorage("light");
    const { result } = renderHook(() => useTheme(storage));

    act(() => systemTheme.setDark(false));

    expect(result.current.resolvedTheme).toBe("light");
    expect(document.documentElement).toHaveAttribute("data-theme", "light");

    act(() => result.current.setPreference("dark"));

    expect(result.current.preference).toBe("dark");
    expect(result.current.resolvedTheme).toBe("dark");
    expect(storeThemePreference).toHaveBeenLastCalledWith("dark");
  }, 10_000);

  it("falls back to light when system theme observation is unavailable", () => {
    vi.stubGlobal("matchMedia", null);
    const { storage } = createStorage("system");

    const { result } = renderHook(() => useTheme(storage));

    expect(result.current.resolvedTheme).toBe("light");
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  }, 10_000);
});
