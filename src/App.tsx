import { useId, type ReactElement } from "react";

import { AppTopbar } from "@/app/shell/AppTopbar";
import { AppWorkspace } from "@/app/shell/AppWorkspace";
import { PersistenceStatus } from "@/app/shell/PersistenceStatus";
import { useAppSelector } from "@/app/store/hooks";
import { useLecteurApplication } from "@/app/useLecteurApplication";
import { AddTextDialog } from "@/features/library";

import styles from "@/App.module.css";

interface AppProps {
  onResetSavedData: () => Promise<void>;
}

export function App({ onResetSavedData }: AppProps): ReactElement {
  const workspaceMainId = useId();
  const loadStatus = useAppSelector(state => state.persistence.loadStatus);
  const {
    activeText,
    reader,
    saveAndReadText,
    selectedDefinition,
    selectedStatus,
    theme,
    vocabulary,
    workspace,
  } = useLecteurApplication();

  return (
    <div
      className={styles.app}
      data-focus-mode={workspace.state.focusMode}
      data-theme={theme.resolvedTheme}
    >
      <a className={styles.skipLink} href={`#${workspaceMainId}`}>
        Skip to reading area
      </a>
      <AppTopbar
        activeText={activeText}
        ready={loadStatus === "ready"}
        theme={theme}
        workspace={workspace}
      />
      <PersistenceStatus mainId={workspaceMainId} onResetSavedData={onResetSavedData} />
      {loadStatus === "ready" && (
        <AppWorkspace
          activeText={activeText}
          mainId={workspaceMainId}
          reader={reader}
          selectedDefinition={selectedDefinition}
          selectedStatus={selectedStatus}
          vocabulary={vocabulary}
          workspace={workspace}
        />
      )}
      {loadStatus === "ready" && workspace.state.isAddingText && (
        <AddTextDialog onClose={workspace.closeAddText} onSave={saveAndReadText} />
      )}
    </div>
  );
}
