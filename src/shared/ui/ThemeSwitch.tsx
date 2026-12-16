import type { ReactElement } from "react";

import type { IconName, ThemePreference } from "@/shared/types";

import { Icon } from "./Icon";

import styles from "@/App.module.css";

interface ThemeOption {
  icon: IconName;
  label: string;
  value: ThemePreference;
}

const THEME_OPTIONS: ThemeOption[] = [
  { icon: "sun", label: "Light", value: "light" },
  { icon: "monitor", label: "System", value: "system" },
  { icon: "moon", label: "Dark", value: "dark" },
];

interface ThemeSwitchProps {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
}

export function ThemeSwitch({ preference, setPreference }: ThemeSwitchProps): ReactElement {
  return (
    <fieldset className={styles.themeSwitch}>
      <legend className={styles.visuallyHidden}>Color theme</legend>
      {THEME_OPTIONS.map((option) => (
        <button
          aria-label={`${option.label} theme`}
          aria-pressed={preference === option.value}
          className={styles.themeOption}
          key={option.value}
          onClick={() => setPreference(option.value)}
          title={`${option.label} theme`}
          type="button"
        >
          <Icon name={option.icon} size={15} />
          <span className={styles.themeLabel}>{option.label}</span>
        </button>
      ))}
    </fieldset>
  );
}
