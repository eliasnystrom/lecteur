import accessibilityStyles from "@/shared/ui/Accessibility.module.css";
import type { ReactElement } from "react";
import type { LearningStatus, VocabularyFilter } from "./types";
import styles from "./VocabularyTabs.module.css";

type VocabularyEntry = [string, LearningStatus];

interface VocabularyTabsProps {
  filter: VocabularyFilter;
  onChange: (filter: VocabularyFilter) => void;
  words: VocabularyEntry[];
}

const FILTERS: { label: string; value: VocabularyFilter }[] = [
  { label: "All words", value: "all" },
  { label: "Learning", value: "learning" },
  { label: "Known", value: "known" },
];

export function VocabularyTabs({ filter, onChange, words }: VocabularyTabsProps): ReactElement {
  return (
    <fieldset className={styles.tabs}>
      <legend className={accessibilityStyles.visuallyHidden}>Vocabulary filter</legend>
      {FILTERS.map((option) => (
        <button
          aria-pressed={filter === option.value}
          key={option.value}
          onClick={() => onChange(option.value)}
          type="button"
        >
          {option.label}
          <span>
            {option.value === "all"
              ? words.length
              : words.filter(([, status]) => status === option.value).length}
          </span>
        </button>
      ))}
    </fieldset>
  );
}
