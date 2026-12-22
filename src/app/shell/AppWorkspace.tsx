import type { ReactElement } from "react";

import { AppRoutes } from "@/app/routes/AppRoutes";
import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import type { WordDefinition } from "@/features/dictionary";
import { WordPopover, type ReaderText, type ReaderTextsModel } from "@/features/reader";
import type { LearningStatus, VocabularyStore } from "@/features/vocabulary";

import { Sidebar } from "./sidebar/Sidebar";

import styles from "./AppWorkspace.module.css";

interface AppWorkspaceProps {
  activeText: ReaderText | undefined;
  mainId: string;
  reader: ReaderTextsModel;
  selectedDefinition: WordDefinition | undefined;
  selectedStatus: LearningStatus | undefined;
  vocabulary: VocabularyStore;
  workspace: AppWorkspaceModel;
}

export function AppWorkspace({
  activeText,
  mainId,
  reader,
  selectedDefinition,
  selectedStatus,
  vocabulary,
  workspace,
}: AppWorkspaceProps): ReactElement {
  const { focusMode, selectedWord } = workspace.state;

  return (
    <div className={styles.workspace}>
      {!focusMode && (
        <Sidebar
          activeText={activeText}
          reader={reader}
          vocabulary={vocabulary}
          workspace={workspace}
        />
      )}
      <main id={mainId} className={styles.main} tabIndex={-1}>
        <AppRoutes
          activeText={activeText}
          reader={reader}
          vocabulary={vocabulary}
          workspace={workspace}
        />
      </main>
      {workspace.state.view === "reader" && !focusMode && selectedWord && (
        <WordPopover
          definition={selectedDefinition}
          onClose={workspace.clearSelectedWord}
          onSetStatus={status => vocabulary.setStatus(selectedWord.word, status)}
          selectedWord={selectedWord}
          status={selectedStatus}
        />
      )}
    </div>
  );
}
