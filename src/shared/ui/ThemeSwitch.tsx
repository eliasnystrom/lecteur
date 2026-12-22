import type { ReactElement } from "react";

import type { IconName, ThemePreference } from "@/shared/types";

import { Icon } from "./Icon";

import accessibilityStyles from "./Accessibility.module.css";
import styles from "./ThemeSwitch.module.css";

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
  disabled?: boolean;
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
}

export function ThemeSwitch({
  disabled = false,
  preference,
  setPreference,
}: ThemeSwitchProps): ReactElement {
  return (
    <fieldset className={styles.switch} disabled={disabled}>
      <legend className={accessibilityStyles.visuallyHidden}>Color theme</legend>
      {THEME_OPTIONS.map(option => (
        <button
          aria-label={`${option.label} theme`}
          aria-pressed={preference === option.value}
          className={styles.option}
          key={option.value}
          onClick={() => setPreference(option.value)}
          title={`${option.label} theme`}
          type="button"
        >
          <Icon name={option.icon} size={15} />
          <span className={styles.label}>{option.label}</span>
        </button>
      ))}
    </fieldset>
  );
}
