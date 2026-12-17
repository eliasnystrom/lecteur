import { clsx } from "clsx";
import type { ReactElement } from "react";

import styles from "./VocabularyProgress.module.css";
import legendStyles from "@/shared/ui/StatusLegend.module.css";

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
          <i className={clsx(legendStyles.dot, legendStyles.learning)} />
          <strong>{learningCount}</strong> learning
        </span>
        <span>
          <i className={clsx(legendStyles.dot, legendStyles.known)} />
          <strong>{knownCount}</strong> known
        </span>
      </div>
    </div>
  );
}
