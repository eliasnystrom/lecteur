import type { ReactElement } from "react";

import type { WordDefinition } from "@/features/dictionary";
import type { LearningStatus } from "@/features/vocabulary";
import { WordStatusSection } from "@/features/vocabulary";
import { Icon } from "@/shared/ui";

import type { SelectedWord } from "./types";
import { WordTranslation } from "./WordTranslation";

import styles from "./WordPopover.module.css";

interface WordPopoverProps {
  definition: WordDefinition | null;
  onClose: () => void;
  onSetStatus: (status: LearningStatus | null) => void;
  selectedWord: SelectedWord;
  status: LearningStatus | null;
}

export function WordPopover({
  definition,
  onClose,
  onSetStatus,
  selectedWord,
  status,
}: WordPopoverProps): ReactElement {
  return (
    <aside aria-labelledby="word-panel-heading" className={styles.panel}>
      <header className={styles.header}>
        <span>Word notes</span>
        <button aria-label="Close word notes" onClick={onClose} type="button">
          <Icon name="close" size={18} />
        </button>
      </header>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <div>
            <p className={styles.type}>{definition?.partOfSpeech ?? "French word"}</p>
            <h2 id="word-panel-heading">{selectedWord.word}</h2>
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
