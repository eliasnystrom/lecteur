import type { ReactElement } from "react";

import type { LearningStatus } from "./types";
import { WordStatusOption } from "./WordStatusOption";

import styles from "./WordStatusChoices.module.css";

interface WordStatusChoicesProps {
  onSetStatus: (status: LearningStatus | undefined) => void;
  status: LearningStatus | undefined;
}

export function WordStatusChoices({ onSetStatus, status }: WordStatusChoicesProps): ReactElement {
  return (
    <div className={styles.choices}>
      <WordStatusOption onSetStatus={onSetStatus} option="learning" status={status} />
      <WordStatusOption onSetStatus={onSetStatus} option="known" status={status} />
    </div>
  );
}
