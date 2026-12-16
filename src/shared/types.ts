export type ThemePreference = "light" | "system" | "dark";
export type ResolvedTheme = Exclude<ThemePreference, "system">;

export type IconName =
  | "arrow"
  | "book"
  | "check"
  | "chevronLeft"
  | "chevronRight"
  | "close"
  | "focus"
  | "library"
  | "menu"
  | "monitor"
  | "moon"
  | "plus"
  | "sun"
  | "vocabulary";
