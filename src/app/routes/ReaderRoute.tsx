import type { ReactElement } from "react";
import { Navigate } from "react-router-dom";

import { Reader, type ReaderText, type SelectedWord, type TextSize } from "@/features/reader";
import type { WordStatuses } from "@/features/vocabulary";

import { APP_ROUTES } from "./routes";

interface ReaderRouteProps {
  activeText: ReaderText | undefined;
  onOpenLibrary: () => void;
  onSelectWord: (selection: SelectedWord) => void;
  selectedTokenId: string | undefined;
  showReaderHint: boolean;
  statuses: WordStatuses;
  textSize: TextSize;
}

export function ReaderRoute({
  activeText,
  onOpenLibrary,
  onSelectWord,
  selectedTokenId,
  showReaderHint,
  statuses,
  textSize,
}: ReaderRouteProps): ReactElement {
  if (!activeText) {
    return <Navigate replace to={APP_ROUTES.library} />;
  }

  return (
    <Reader
      onOpenLibrary={onOpenLibrary}
      onSelectWord={onSelectWord}
      selectedTokenId={selectedTokenId}
      showReaderHint={showReaderHint}
      statuses={statuses}
      text={activeText}
      textSize={textSize}
    />
  );
}
