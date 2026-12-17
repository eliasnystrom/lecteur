import type { ReactElement } from "react";

import type { ReaderText } from "@/features/reader";
import { Icon } from "@/shared/ui";

import styles from "./VocabularyHeader.module.css";
import buttonStyles from "@/shared/ui/Button.module.css";
import typographyStyles from "@/shared/ui/Typography.module.css";

interface VocabularyHeaderProps {
  onOpenText: (text: ReaderText) => void;
  text: ReaderText | null;
}

export function VocabularyHeader({ onOpenText, text }: VocabularyHeaderProps): ReactElement {
  return (
    <header className={styles.header}>
      <div>
        <p className={typographyStyles.eyebrow}>Words you have noticed</p>
        <h1>Vocabulary</h1>
        <p>Your list stays simple: either you are learning a word, or you know it.</p>
      </div>
      {text && (
        <button className={buttonStyles.secondary} onClick={() => onOpenText(text)} type="button">
          Continue reading
          <Icon name="arrow" size={17} />
        </button>
      )}
    </header>
  );
}
