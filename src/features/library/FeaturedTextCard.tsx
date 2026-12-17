import { clsx } from "clsx";
import type { ReactElement } from "react";

import { readingTime, type ReaderText } from "@/features/reader";
import { Icon } from "@/shared/ui";

import styles from "./FeaturedTextCard.module.css";
import buttonStyles from "@/shared/ui/Button.module.css";

interface FeaturedTextCardProps {
  onSelect: (text: ReaderText) => void;
  text: ReaderText;
}

export function FeaturedTextCard({ onSelect, text }: FeaturedTextCardProps): ReactElement {
  return (
    <article className={clsx(styles.card, styles.sage)}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>A gentle place to start</p>
        <h2>{text.title}</h2>
        <p className={styles.excerpt}>
          “Chaque matin, Camille quitte son appartement pendant que la ville commence à s’éveiller.”
        </p>
        <div className={styles.meta}>
          <span>{text.difficulty}</span>
          <span aria-hidden="true">•</span>
          <span>{readingTime(text)} min read</span>
        </div>
        <button
          aria-label={`Open ${text.title}`}
          className={buttonStyles.light}
          onClick={() => onSelect(text)}
          type="button"
        >
          Start reading
          <Icon name="arrow" size={17} />
        </button>
      </div>
      <div aria-hidden="true" className={styles.artwork}>
        <span className={styles.sun} />
        <span className={styles.building} />
        <span className={styles.cup}>L</span>
        <span className={styles.line} />
      </div>
    </article>
  );
}
