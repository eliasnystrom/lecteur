import type { ReactElement } from "react";

import { Icon } from "@/shared/ui";

import type { TextSize } from "./types";

import styles from "./ReadingTools.module.css";

interface ReadingToolsProps {
  focusMode: boolean;
  onCycleTextSize: (direction: "larger" | "smaller") => void;
  onToggleFocus: () => void;
  textSize: TextSize;
}

export function ReadingTools({
  focusMode,
  onCycleTextSize,
  onToggleFocus,
  textSize,
}: ReadingToolsProps): ReactElement {
  return (
    <div className={styles.tools}>
      <button
        aria-label="Decrease text size"
        disabled={textSize === "small"}
        onClick={() => onCycleTextSize("smaller")}
        type="button"
      >
        <span className={styles.smallA}>A</span>
      </button>
      <button
        aria-label="Increase text size"
        disabled={textSize === "large"}
        onClick={() => onCycleTextSize("larger")}
        type="button"
      >
        <span className={styles.largeA}>A</span>
      </button>
      <span className={styles.divider} />
      <button
        aria-label={focusMode ? "Exit focus mode" : "Enter focus mode"}
        aria-pressed={focusMode}
        className={styles.focus}
        onClick={onToggleFocus}
        type="button"
      >
        <Icon name="focus" size={17} />
        <span>{focusMode ? "Exit focus" : "Focus"}</span>
      </button>
    </div>
  );
}
