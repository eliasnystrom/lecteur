import type { ReactElement } from "react";

import type { WordStatuses } from "@/features/vocabulary";

import { ReaderParagraph } from "./ReaderParagraph";
import type { ReaderText, SelectedWord, TextSize } from "./types";
import { getReaderParagraphs } from "./utils";

import styles from "./ReaderTextContent.module.css";

interface ReaderTextContentProps {
  onSelectWord: (selection: SelectedWord) => void;
  selectedTokenId: string | undefined;
  statuses: WordStatuses;
  text: ReaderText;
  textSize: TextSize;
}

export function ReaderTextContent({
  onSelectWord,
  selectedTokenId,
  statuses,
  text,
  textSize,
}: ReaderTextContentProps): ReactElement {
  return (
    <div aria-label="French reading text" className={styles.text} data-size={textSize}>
      {getReaderParagraphs(text).map(paragraph => (
        <ReaderParagraph
          key={paragraph.id}
          onSelectWord={onSelectWord}
          paragraph={paragraph}
          selectedTokenId={selectedTokenId}
          statuses={statuses}
        />
      ))}
    </div>
  );
}
