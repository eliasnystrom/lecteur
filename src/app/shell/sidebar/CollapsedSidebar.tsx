import type { ReactElement } from "react";

import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import type { ReaderText } from "@/features/reader";
import type { VocabularyStore } from "@/features/vocabulary";
import { IconButton } from "@/shared/ui";

import { RailNavigation } from "./RailNavigation";

import styles from "./CollapsedSidebar.module.css";

interface CollapsedSidebarProps {
  activeText: ReaderText | undefined;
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
      <IconButton
        className={styles.expand}
        icon="chevronRight"
        label="Expand library"
        onClick={workspace.expandSidebar}
        variant="outline"
      />
      <RailNavigation activeText={activeText} vocabulary={vocabulary} workspace={workspace} />
      <span className={styles.label}>lecteur</span>
    </div>
  );
}
