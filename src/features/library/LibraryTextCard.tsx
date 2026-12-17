import { clsx } from "clsx";
import type { ReactElement } from "react";

import { READER_TEXT_MOODS, readingTime, type ReaderText } from "@/features/reader";
import { Icon } from "@/shared/ui";

import styles from "./LibraryTextCard.module.css";

const MOOD_CLASSES: Record<ReaderText["mood"], string> = {
  [READER_TEXT_MOODS.reflective]: styles.blue ?? '',
  [READER_TEXT_MOODS.warm]: styles.rose ?? '',
  [READER_TEXT_MOODS.calm]: styles.sage ?? '',
};

interface LibraryTextCardProps {
  onSelect: (text: ReaderText) => void;
  text: ReaderText;
}

export function LibraryTextCard({ onSelect, text }: LibraryTextCardProps): ReactElement {
  return (
    <article className={clsx(styles.card, MOOD_CLASSES[text.mood])}>
      <div className={styles.topline}>
        <span>{text.difficulty}</span>
        <span>{readingTime(text)} min</span>
      </div>
      <h3>{text.title}</h3>
      <p>{text.description}</p>
      <button
        aria-label={`Read ${text.title}`}
        className={styles.button}
        onClick={() => onSelect(text)}
        type="button"
      >
        Read text
        <Icon name="arrow" size={16} />
      </button>
    </article>
  );
}
