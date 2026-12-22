import { type ReactElement, useId } from "react";

import type { WordDefinition } from "@/features/dictionary";
import type { LearningStatus } from "@/features/vocabulary";
import { WordStatusSection } from "@/features/vocabulary";
import { IconButton } from "@/shared/ui";

import type { SelectedWord } from "./types";
import { WordTranslation } from "./WordTranslation";

import styles from "./WordPopover.module.css";

interface WordPopoverProps {
  definition: WordDefinition | undefined;
  onClose: () => void;
  onSetStatus: (status: LearningStatus | undefined) => void;
  selectedWord: SelectedWord;
  status: LearningStatus | undefined;
}

export function WordPopover({
  definition,
  onClose,
  onSetStatus,
  selectedWord,
  status,
}: WordPopoverProps): ReactElement {
  const headingId = useId();

  return (
    <aside aria-labelledby={headingId} className={styles.panel}>
      <header className={styles.header}>
        <span>Word notes</span>
        <IconButton icon="close" iconSize={18} label="Close word notes" onClick={onClose} />
      </header>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <div>
            <p className={styles.type}>{definition?.partOfSpeech ?? "French word"}</p>
            <h2 id={headingId}>{selectedWord.word}</h2>
          </div>
          {definition && <span className={styles.pronunciation}>{definition.pronunciation}</span>}
        </div>
        <WordTranslation definition={definition} />
        <blockquote>{selectedWord.sentence}</blockquote>
        <WordStatusSection onSetStatus={onSetStatus} status={status} />
      </div>
    </aside>
  );
}
