import { clsx } from "clsx";
import type { ReactElement } from "react";

import styles from "./ReaderFooter.module.css";
import legendStyles from "@/shared/ui/StatusLegend.module.css";

interface ReaderFooterProps {
  onBack: () => void;
}

export function ReaderFooter({ onBack }: ReaderFooterProps): ReactElement {
  return (
    <footer className={styles.footer}>
      <span>
        <i className={clsx(legendStyles.dot, legendStyles.learning)} />
        Learning
      </span>
      <span>
        <i className={clsx(legendStyles.dot, legendStyles.known)} />
        Known
      </span>
      <button onClick={onBack} type="button">
        Back to your library
      </button>
    </footer>
  );
}
