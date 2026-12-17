import type { ReactElement } from "react";

import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import type { ReaderText } from "@/features/reader";
import type { VocabularyStore } from "@/features/vocabulary";
import { Icon } from "@/shared/ui";

import { RailNavigation } from "./RailNavigation";

import styles from "./CollapsedSidebar.module.css";

interface CollapsedSidebarProps {
  activeText: ReaderText | null;
  vocabulary: VocabularyStore;
  workspace: AppWorkspaceModel;
}

export function CollapsedSidebar({
  activeText,
  vocabulary,
  workspace,
}: CollapsedSidebarProps): ReactElement {
  return (
    <div className={styles.rail}>
      <button
        aria-label="Expand library"
        className={styles.expand}
        onClick={workspace.expandSidebar}
        type="button"
      >
        <Icon name="chevronRight" size={18} />
      </button>
      <RailNavigation activeText={activeText} vocabulary={vocabulary} workspace={workspace} />
      <span className={styles.label}>lecteur</span>
    </div>
  );
}
