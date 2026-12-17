import { useId, type ReactElement } from "react";

import { AppTopbar } from "@/app/shell/AppTopbar";
import { AppWorkspace } from "@/app/shell/AppWorkspace";
import { useLecteurApplication } from "@/app/useLecteurApplication";
import { AddTextDialog } from "@/features/library";
import { browserAppStorage, type AppStorage } from "@/shared/storage";

import styles from "@/App.module.css";

interface AppProps {
  storage?: AppStorage;
}

export function App({ storage = browserAppStorage }: AppProps): ReactElement {
  const workspaceMainId = useId();
  const {
    activeText,
    reader,
    saveAndReadText,
    selectedDefinition,
    selectedStatus,
    theme,
    vocabulary,
    workspace,
  } = useLecteurApplication(storage);

  return (
    <div
      className={styles.app}
      data-focus-mode={workspace.state.focusMode}
      data-theme={theme.resolvedTheme}
    >
      <a className={styles.skipLink} href={`#${workspaceMainId}`}>
        Skip to reading area
      </a>
      <AppTopbar activeText={activeText} theme={theme} workspace={workspace} />
      <AppWorkspace
        activeText={activeText}
        mainId={workspaceMainId}
        reader={reader}
        selectedDefinition={selectedDefinition}
        selectedStatus={selectedStatus}
        vocabulary={vocabulary}
        workspace={workspace}
      />
      {workspace.state.isAddingText && (
        <AddTextDialog onClose={workspace.closeAddText} onSave={saveAndReadText} />
      )}
    </div>
  );
}
