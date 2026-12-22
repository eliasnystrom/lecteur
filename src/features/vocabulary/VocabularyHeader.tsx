import type { ReactElement } from "react";

import type { ReaderText } from "@/features/reader";
import { Button, Eyebrow, Icon } from "@/shared/ui";

import styles from "./VocabularyHeader.module.css";

interface VocabularyHeaderProps {
  onOpenText: (text: ReaderText) => void;
  text: ReaderText | undefined;
}

export function VocabularyHeader({ onOpenText, text }: VocabularyHeaderProps): ReactElement {
  return (
    <header className={styles.header}>
      <div>
        <Eyebrow>Words you have noticed</Eyebrow>
        <h1>Vocabulary</h1>
        <p>Your list stays simple: either you are learning a word, or you know it.</p>
      </div>
      {text && (
        <Button variant="secondary" onClick={() => onOpenText(text)}>
          Continue reading
          <Icon name="arrow" size={17} />
        </Button>
      )}
    </header>
  );
}
