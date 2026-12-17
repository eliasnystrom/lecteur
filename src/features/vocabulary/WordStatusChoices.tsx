import type { ReactElement } from "react";
import type { LearningStatus } from "./types";
import styles from "./WordStatusChoices.module.css";
import { WordStatusOption } from "./WordStatusOption";

interface WordStatusChoicesProps {
  onSetStatus: (status: LearningStatus | null) => void;
  status: LearningStatus | null;
}

export function WordStatusChoices({ onSetStatus, status }: WordStatusChoicesProps): ReactElement {
  return (
    <div className={styles.choices}>
      <WordStatusOption onSetStatus={onSetStatus} option="learning" status={status} />
      <WordStatusOption onSetStatus={onSetStatus} option="known" status={status} />
    </div>
  );
}
