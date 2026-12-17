import type { ReactElement } from "react";

import { StatusDot } from "@/shared/ui";

import styles from "./VocabularyProgress.module.css";

interface VocabularyProgressProps {
  knownCount: number;
  learningCount: number;
}

export function VocabularyProgress({
  knownCount,
  learningCount,
}: VocabularyProgressProps): ReactElement {
  return (
    <div className={styles.progress}>
      <p>Your words</p>
      <div>
        <span>
          <StatusDot status="learning" />
          <strong>{learningCount}</strong> learning
        </span>
        <span>
          <StatusDot status="known" />
          <strong>{knownCount}</strong> known
        </span>
      </div>
    </div>
  );
}
