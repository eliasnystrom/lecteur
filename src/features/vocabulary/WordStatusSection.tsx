import { useId, type ReactElement } from "react";

import type { LearningStatus } from "./types";
import { WordStatusChoices } from "./WordStatusChoices";

import styles from "./WordStatusSection.module.css";
import typographyStyles from "@/shared/ui/Typography.module.css";

interface WordStatusSectionProps {
  onSetStatus: (status: LearningStatus | null) => void;
  status: LearningStatus | null;
}

export function WordStatusSection({ onSetStatus, status }: WordStatusSectionProps): ReactElement {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={styles.section}>
      <p className={typographyStyles.eyebrow}>Your progress</p>
      <h3 id={headingId}>How well do you know it?</h3>
      <p className={styles.description}>No score needed. You can change this whenever you like.</p>
      <WordStatusChoices onSetStatus={onSetStatus} status={status} />
      {status ? (
        <button className={styles.clear} onClick={() => onSetStatus(null)} type="button">
          Leave unmarked
        </button>
      ) : (
        <p className={styles.unmarked}>It is currently unmarked.</p>
      )}
    </section>
  );
}
