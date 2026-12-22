import type { ReactElement } from "react";

import {
  normalizeWord,
  tokenizeParagraph,
  type ReaderParagraph as ReaderParagraphModel,
} from "@/features/tokenizer";
import type { WordStatuses } from "@/features/vocabulary";

import type { SelectedWord } from "./types";

import styles from "./ReaderParagraph.module.css";

interface ReaderParagraphProps {
  onSelectWord: (selection: SelectedWord) => void;
  paragraph: ReaderParagraphModel;
  selectedTokenId: string | undefined;
  statuses: WordStatuses;
}

export function ReaderParagraph({
  onSelectWord,
  paragraph,
  selectedTokenId,
  statuses,
}: ReaderParagraphProps): ReactElement {
  return (
    <p>
      {tokenizeParagraph(paragraph).map(token => {
        if (!token.isWord) {
          return token.value;
        }

        const status = statuses[normalizeWord(token.value)];
        return (
          <button
            type="button"
            aria-label={`Look up ${token.value}`}
            className={styles.word}
            data-selected={selectedTokenId === token.id}
            data-status={status ?? "unmarked"}
            key={token.id}
            onClick={() =>
              onSelectWord({
                sentence: paragraph.content,
                tokenId: token.id,
                word: token.value,
              })
            }
          >
            {token.value}
          </button>
        );
      })}
    </p>
  );
}
