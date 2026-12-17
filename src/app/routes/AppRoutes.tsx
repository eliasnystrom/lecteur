import type { ReactElement } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import { LibraryPage } from "@/features/library";
import type { ReaderText, ReaderTextsModel } from "@/features/reader";
import type { VocabularyStore } from "@/features/vocabulary";
import { VocabularyList } from "@/features/vocabulary";

import { ReaderRoute } from "./ReaderRoute";
import { APP_ROUTES } from "./routes";

interface AppRoutesProps {
  activeText: ReaderText | null;
  reader: ReaderTextsModel;
  vocabulary: VocabularyStore;
  workspace: AppWorkspaceModel;
}

export function AppRoutes({
  activeText,
  reader,
  vocabulary,
  workspace,
}: AppRoutesProps): ReactElement {
  const { selectedWord } = workspace.state;

  return (
    <Routes>
      <Route
        element={
          <LibraryPage
            onAddText={workspace.openAddText}
            onOpenText={workspace.openText}
            texts={reader.texts}
          />
        }
        path={APP_ROUTES.library}
      />
      <Route
        element={
          <ReaderRoute
            activeText={activeText}
            onOpenLibrary={workspace.openLibrary}
            onSelectWord={workspace.selectWord}
            selectedTokenId={selectedWord?.tokenId ?? null}
            showReaderHint={workspace.state.showReaderHint}
            statuses={vocabulary.statuses}
            textSize={workspace.state.textSize}
          />
        }
        path={APP_ROUTES.reader}
      />
      <Route
        element={
          <VocabularyList
            activeText={activeText}
            onOpenText={workspace.openText}
            onSetStatus={vocabulary.setStatus}
            statuses={vocabulary.statuses}
          />
        }
        path={APP_ROUTES.vocabulary}
      />
      <Route element={<Navigate replace to={APP_ROUTES.library} />} path="*" />
    </Routes>
  );
}
