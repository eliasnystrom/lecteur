import type { ReactElement } from "react";

import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import type { ReaderText } from "@/features/reader";
import type { VocabularyStore } from "@/features/vocabulary";
import { Icon } from "@/shared/ui";

import styles from "./Navigation.module.css";

interface NavigationProps {
  activeText: ReaderText | undefined;
  vocabulary: VocabularyStore;
  workspace: AppWorkspaceModel;
}

export function Navigation({ activeText, vocabulary, workspace }: NavigationProps): ReactElement {
  const { view } = workspace.state;
  const wordCount = vocabulary.learningCount + vocabulary.knownCount;

  return (
    <nav aria-label="Primary navigation" className={styles.nav}>
      <button
        aria-current={view === "library" ? "page" : false}
        onClick={workspace.openLibrary}
        type="button"
      >
        <Icon name="library" size={18} />
        Library
      </button>
      {activeText && (
        <button
          aria-current={view === "reader" ? "page" : false}
          onClick={() => {
            workspace.openText(activeText);
          }}
          type="button"
        >
          <Icon name="book" size={18} />
          Continue reading
        </button>
      )}
      <button
        aria-current={view === "vocabulary" ? "page" : false}
        onClick={workspace.openVocabulary}
        type="button"
      >
        <Icon name="vocabulary" size={18} />
        Vocabulary
        {wordCount > 0 && <span className={styles.count}>{wordCount}</span>}
      </button>
    </nav>
  );
}
