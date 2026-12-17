import type { ReactElement } from "react";

import styles from "./ReaderHint.module.css";

export function ReaderHint(): ReactElement {
  return (
    <div className={styles.hint}>
      <span className={styles.icon} aria-hidden="true">
        Aa
      </span>
      <span>
        <strong>Read at your pace.</strong> Click any word to see it in context.
      </span>
    </div>
  );
}
