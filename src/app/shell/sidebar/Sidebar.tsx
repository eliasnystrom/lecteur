import type { ReactElement } from "react";

import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import type { ReaderText, ReaderTextsModel } from "@/features/reader";
import type { VocabularyStore } from "@/features/vocabulary";

import { CollapsedSidebar } from "./CollapsedSidebar";
import { ExpandedSidebar } from "./ExpandedSidebar";

import styles from "./Sidebar.module.css";

interface SidebarProps {
  activeText: ReaderText | undefined;
  reader: ReaderTextsModel;
  vocabulary: VocabularyStore;
  workspace: AppWorkspaceModel;
}

export function Sidebar({ activeText, reader, vocabulary, workspace }: SidebarProps): ReactElement {
  const { mobileSidebarOpen, sidebarExpanded } = workspace.state;

  return (
    <>
      <button
        aria-label="Close library menu"
        className={styles.backdrop}
        data-open={mobileSidebarOpen}
        onClick={workspace.closeMobileSidebar}
        type="button"
      />
      <aside
        className={styles.sidebar}
        data-expanded={sidebarExpanded}
        data-mobile-open={mobileSidebarOpen}
      >
        <ExpandedSidebar
          activeText={activeText}
          reader={reader}
          vocabulary={vocabulary}
          workspace={workspace}
        />
        <CollapsedSidebar activeText={activeText} vocabulary={vocabulary} workspace={workspace} />
      </aside>
    </>
  );
}
