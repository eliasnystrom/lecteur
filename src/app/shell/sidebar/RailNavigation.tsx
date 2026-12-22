import type { ReactElement } from "react";

import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import type { ReaderText } from "@/features/reader";
import type { VocabularyStore } from "@/features/vocabulary";
import { Icon, IconButton } from "@/shared/ui";

import styles from "./RailNavigation.module.css";

interface RailNavigationProps {
  activeText: ReaderText | undefined;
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
      <IconButton
        aria-current={view === "library" ? "page" : false}
        icon="library"
        iconSize={19}
        label="Library"
        onClick={workspace.openLibrary}
      />
      {activeText && (
        <IconButton
          aria-current={view === "reader" ? "page" : false}
          icon="book"
          iconSize={19}
          label="Continue reading"
          onClick={() => workspace.openText(activeText)}
        />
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
      <IconButton
        className={styles.add}
        icon="plus"
        iconSize={19}
        label="Add a text"
        onClick={workspace.openAddText}
      />
    </div>
  );
}
