import { clsx } from "clsx";
import type { HTMLAttributes, ReactElement } from "react";

import styles from "./StatusDot.module.css";

interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  status: "learning" | "known";
}

export function StatusDot({ className, status, ...props }: StatusDotProps): ReactElement {
  return (
    <span aria-hidden="true" className={clsx(styles.dot, styles[status], className)} {...props} />
  );
}
