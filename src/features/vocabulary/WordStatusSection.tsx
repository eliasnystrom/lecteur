import { useId, type ReactElement } from "react";

import { Eyebrow } from "@/shared/ui";

import type { LearningStatus } from "./types";
import { WordStatusChoices } from "./WordStatusChoices";

import styles from "./WordStatusSection.module.css";

interface WordStatusSectionProps {
  onSetStatus: (status: LearningStatus | undefined) => void;
  status: LearningStatus | undefined;
}

export function WordStatusSection({ onSetStatus, status }: WordStatusSectionProps): ReactElement {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={styles.section}>
      <Eyebrow>Your progress</Eyebrow>
      <h3 id={headingId}>How well do you know it?</h3>
      <p className={styles.description}>No score needed. You can change this whenever you like.</p>
      <WordStatusChoices onSetStatus={onSetStatus} status={status} />
      {status ? (
        <button className={styles.clear} onClick={() => onSetStatus(undefined)} type="button">
          Leave unmarked
        </button>
      ) : (
        <p className={styles.unmarked}>It is currently unmarked.</p>
      )}
    </section>
  );
}
