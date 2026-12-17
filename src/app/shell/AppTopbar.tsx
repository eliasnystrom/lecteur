import type { ReactElement } from "react";

import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import { ReadingTools, type ReaderText } from "@/features/reader";
import type { ThemeModel } from "@/shared/hooks";
import { Icon, ThemeSwitch } from "@/shared/ui";

import styles from "./AppTopbar.module.css";

interface AppTopbarProps {
  activeText: ReaderText | null;
  theme: ThemeModel;
  workspace: AppWorkspaceModel;
}

export function AppTopbar({ activeText, theme, workspace }: AppTopbarProps): ReactElement {
  const isReading = activeText && workspace.state.view === "reader";

  return (
    <header className={styles.topbar}>
      <div className={styles.start}>
        <button
          aria-label="Open library menu"
          className={styles.menu}
          onClick={workspace.openMobileSidebar}
          type="button"
        >
          <Icon name="menu" size={19} />
        </button>
        <button
          aria-label="Go to library"
          className={styles.brand}
          onClick={workspace.openLibrary}
          type="button"
        >
          <span className={styles.mark} aria-hidden="true">
            L
          </span>
          <span>lecteur</span>
        </button>
        {isReading && (
          <div className={styles.currentText}>
            <span aria-hidden="true">/</span>
            <span>{activeText.title}</span>
          </div>
        )}
      </div>
      <div className={styles.actions}>
        {isReading && (
          <ReadingTools
            focusMode={workspace.state.focusMode}
            onCycleTextSize={workspace.cycleTextSize}
            onToggleFocus={workspace.toggleFocus}
            textSize={workspace.state.textSize}
          />
        )}
        <ThemeSwitch preference={theme.preference} setPreference={theme.setPreference} />
      </div>
    </header>
  );
}
