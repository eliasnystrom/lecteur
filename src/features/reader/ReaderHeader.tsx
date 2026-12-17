import type { ReactElement } from "react";

import type { ReaderText } from "./types";
import { readingTime, wordCount } from "./utils";

import styles from "./ReaderHeader.module.css";

interface ReaderHeaderProps {
  text: ReaderText;
}

export function ReaderHeader({ text }: ReaderHeaderProps): ReactElement {
  return (
    <header className={styles.heading}>
      <div className={styles.meta}>
        <span>{text.difficulty}</span>
        <span aria-hidden="true">•</span>
        <span>{wordCount(text)} words</span>
        <span aria-hidden="true">•</span>
        <span>{readingTime(text)} min read</span>
      </div>
      <h1 id="reading-title">{text.title}</h1>
      <p>{text.author}</p>
    </header>
  );
}
