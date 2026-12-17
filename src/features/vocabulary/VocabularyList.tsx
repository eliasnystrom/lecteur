import { useState, type ReactElement } from "react";

import type { ReaderText } from "@/features/reader";

import { EmptyVocabulary } from "./EmptyVocabulary";
import type { LearningStatus, VocabularyFilter, WordStatuses } from "./types";
import { VocabularyCard } from "./VocabularyCard";
import { VocabularyHeader } from "./VocabularyHeader";
import { VocabularyTabs } from "./VocabularyTabs";

import styles from "./VocabularyList.module.css";

interface VocabularyListProps {
  activeText: ReaderText | null;
  onOpenText: (text: ReaderText) => void;
  onSetStatus: (word: string, status: LearningStatus | null) => void;
  statuses: WordStatuses;
}

export function VocabularyList({
  activeText,
  onOpenText,
  onSetStatus,
  statuses,
}: VocabularyListProps): ReactElement {
  const [filter, setFilter] = useState<VocabularyFilter>("all");
  const words: [string, LearningStatus][] = Object.entries(statuses);
  const visibleWords = filter === "all" ? words : words.filter(([, status]) => status === filter);

  return (
    <div className={styles.page}>
      <VocabularyHeader onOpenText={onOpenText} text={activeText} />
      <VocabularyTabs filter={filter} onChange={setFilter} words={words} />
      {visibleWords.length === 0 ? (
        <EmptyVocabulary hasWords={words.length > 0} onOpenText={onOpenText} text={activeText} />
      ) : (
        <div className={styles.list}>
          {visibleWords.map(([word, status]) => (
            <VocabularyCard key={word} onSetStatus={onSetStatus} status={status} word={word} />
          ))}
        </div>
      )}
    </div>
  );
}
