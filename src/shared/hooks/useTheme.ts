import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";

import type { AppStorage } from "@/shared/storage";
import type { ResolvedTheme, ThemePreference } from "@/shared/types";

const DARK_COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)";
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function hasSystemThemeSupport(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function";
}

function readSystemPrefersDark(): boolean {
  return hasSystemThemeSupport() && window.matchMedia(DARK_COLOR_SCHEME_QUERY).matches;
}

function subscribeToSystemTheme(onStoreChange: () => void): () => void {
  if (!hasSystemThemeSupport()) {
    return () => {
      /* no-op */
    };
  }

  const mediaQuery = window.matchMedia(DARK_COLOR_SCHEME_QUERY);
  mediaQuery.addEventListener("change", onStoreChange);

  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function applyDocumentTheme(theme: ResolvedTheme): void {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export interface ThemeModel {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
}

export function useTheme(storage: AppStorage): ThemeModel {
  const [preference, setPreference] = useState<ThemePreference>(storage.readThemePreference);
  const systemPrefersDark = useSyncExternalStore(
    subscribeToSystemTheme,
    readSystemPrefersDark,
    () => false,
  );

  const resolvedTheme: ResolvedTheme =
    preference === "system" ? (systemPrefersDark ? "dark" : "light") : preference;

  useBrowserLayoutEffect(() => {
    applyDocumentTheme(resolvedTheme);
  }, [resolvedTheme]);

  useEffect(() => {
    storage.storeThemePreference(preference);
  }, [preference, storage]);

  return { preference, resolvedTheme, setPreference };
}
