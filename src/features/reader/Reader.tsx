import { useId, type ReactElement } from "react";

import type { WordStatuses } from "@/features/vocabulary";
import { Icon } from "@/shared/ui";

import { ReaderFooter } from "./ReaderFooter";
import { ReaderHeader } from "./ReaderHeader";
import { ReaderHint } from "./ReaderHint";
import { ReaderTextContent } from "./ReaderTextContent";
import type { ReaderText, SelectedWord, TextSize } from "./types";

import styles from "./Reader.module.css";

interface ReaderProps {
  onOpenLibrary: () => void;
  onSelectWord: (selection: SelectedWord) => void;
  selectedTokenId: string | undefined;
  showReaderHint: boolean;
  statuses: WordStatuses;
  text: ReaderText;
  textSize: TextSize;
}

export function Reader({
  onOpenLibrary,
  onSelectWord,
  selectedTokenId,
  showReaderHint,
  statuses,
  text,
  textSize,
}: ReaderProps): ReactElement {
  const headingId = useId();

  return (
    <div className={styles.view}>
      <div className={styles.column}>
        <button className={styles.backLink} onClick={onOpenLibrary} type="button">
          <Icon name="chevronLeft" size={16} />
          Library
        </button>
        <article aria-labelledby={headingId} className={styles.paper}>
          <ReaderHeader headingId={headingId} text={text} />
          {showReaderHint && <ReaderHint />}
          <ReaderTextContent
            onSelectWord={onSelectWord}
            selectedTokenId={selectedTokenId}
            statuses={statuses}
            text={text}
            textSize={textSize}
          />
          <ReaderFooter onBack={onOpenLibrary} />
        </article>
      </div>
    </div>
  );
}
