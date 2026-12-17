import type { ReactElement } from "react";

import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import type { ReaderText } from "@/features/reader";
import type { VocabularyStore } from "@/features/vocabulary";
import { Icon } from "@/shared/ui";

import styles from "./RailNavigation.module.css";

interface RailNavigationProps {
  activeText: ReaderText | null;
  vocabulary: VocabularyStore;
  workspace: AppWorkspaceModel;
}

export function RailNavigation({
  activeText,
  vocabulary,
  workspace,
}: RailNavigationProps): ReactElement {
  const { view } = workspace.state;
  const wordCount = vocabulary.learningCount + vocabulary.knownCount;

  return (
    <div className={styles.buttons}>
      <button
        aria-label="Library"
        aria-current={view === "library" ? "page" : false}
        onClick={workspace.openLibrary}
        type="button"
      >
        <Icon name="library" size={19} />
      </button>
      {activeText && (
        <button
          aria-label="Continue reading"
          aria-current={view === "reader" ? "page" : false}
          onClick={() => workspace.openText(activeText)}
          type="button"
        >
          <Icon name="book" size={19} />
        </button>
      )}
      <button
        aria-label="Vocabulary"
        aria-current={view === "vocabulary" ? "page" : false}
        onClick={workspace.openVocabulary}
        type="button"
      >
        <Icon name="vocabulary" size={19} />
        {wordCount > 0 && <span className={styles.count}>{wordCount}</span>}
      </button>
      <button
        aria-label="Add a text"
        className={styles.add}
        onClick={workspace.openAddText}
        type="button"
      >
        <Icon name="plus" size={19} />
      </button>
    </div>
  );
}
