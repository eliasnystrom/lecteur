import type { ReactElement } from "react";

import { loadDictionary, lookup } from "@/features/dictionary";
import { Icon } from "@/shared/ui";

import type { LearningStatus } from "./types";

import styles from "./VocabularyCard.module.css";

interface VocabularyCardProps {
  onSetStatus: (word: string, status: LearningStatus | null) => void;
  status: LearningStatus;
  word: string;
}

export function VocabularyCard({ onSetStatus, status, word }: VocabularyCardProps): ReactElement {
  const definition = lookup(loadDictionary(), word);

  return (
    <article className={styles.card}>
      <div>
        <span className={styles.status} data-status={status}>
          {status === "learning" ? "Learning" : "Known"}
        </span>
        <h2>{word}</h2>
        <p>{definition?.translation ?? "No sample translation saved"}</p>
      </div>
      <div className={styles.actions}>
        <button
          aria-pressed={status === "learning"}
          onClick={() => onSetStatus(word, "learning")}
          type="button"
        >
          Learning
        </button>
        <button
          aria-pressed={status === "known"}
          onClick={() => onSetStatus(word, "known")}
          type="button"
        >
          Known
        </button>
        <button
          aria-label={`Remove ${word} from vocabulary`}
          className={styles.remove}
          onClick={() => onSetStatus(word, null)}
          type="button"
        >
          <Icon name="close" size={16} />
        </button>
      </div>
    </article>
  );
}
