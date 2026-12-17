import type { ReactElement } from "react";

import { StatusDot } from "@/shared/ui";

import styles from "./ReaderFooter.module.css";

interface ReaderFooterProps {
  onBack: () => void;
}

export function ReaderFooter({ onBack }: ReaderFooterProps): ReactElement {
  return (
    <footer className={styles.footer}>
      <span>
        <StatusDot status="learning" />
        Learning
      </span>
      <span>
        <StatusDot status="known" />
        Known
      </span>
      <button onClick={onBack} type="button">
        Back to your library
      </button>
    </footer>
  );
}
