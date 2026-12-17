import type { ReactElement } from "react";

import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import type { ReaderText, ReaderTextsModel } from "@/features/reader";
import type { VocabularyStore } from "@/features/vocabulary";
import { Icon } from "@/shared/ui";

import { Navigation } from "./Navigation";
import { TextList } from "./TextList";
import { VocabularyProgress } from "./VocabularyProgress";

import styles from "./ExpandedSidebar.module.css";

interface ExpandedSidebarProps {
  activeText: ReaderText | null;
  reader: ReaderTextsModel;
  vocabulary: VocabularyStore;
  workspace: AppWorkspaceModel;
}

export function ExpandedSidebar({
  activeText,
  reader,
  vocabulary,
  workspace,
}: ExpandedSidebarProps): ReactElement {
  return (
    <div className={styles.full}>
      <header className={styles.header}>
        <span>Browse</span>
        <button aria-label="Collapse sidebar" onClick={workspace.collapseSidebar} type="button">
          <Icon name="chevronLeft" size={18} />
        </button>
        <button
          aria-label="Close library menu"
          className={styles.mobileClose}
          onClick={workspace.closeMobileSidebar}
          type="button"
        >
          <Icon name="close" size={18} />
        </button>
      </header>
      <Navigation activeText={activeText} vocabulary={vocabulary} workspace={workspace} />
      <div className={styles.divider} />
      <TextList reader={reader} workspace={workspace} />
      <VocabularyProgress
        knownCount={vocabulary.knownCount}
        learningCount={vocabulary.learningCount}
      />
    </div>
  );
}
