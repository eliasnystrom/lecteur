import type { ReactElement } from "react";

import type { ReaderText } from "@/features/reader";
import { Button, Icon } from "@/shared/ui";

import styles from "./EmptyVocabulary.module.css";

interface EmptyVocabularyProps {
  hasWords: boolean;
  onOpenText: (text: ReaderText) => void;
  text: ReaderText | undefined;
}

export function EmptyVocabulary({
  hasWords,
  onOpenText,
  text,
}: EmptyVocabularyProps): ReactElement {
  return (
    <section className={styles.empty}>
      <span className={styles.icon}>
        <Icon name="vocabulary" size={28} />
      </span>
      <h2>{hasWords ? "Nothing in this group yet" : "Your word list is ready"}</h2>
      <p>
        {hasWords
          ? "Choose another filter to see the rest of your words."
          : "Open a text and mark a word as Learning or Known. It will appear here."}
      </p>
      {text && <Button onClick={() => onOpenText(text)}>Open your text</Button>}
    </section>
  );
}
