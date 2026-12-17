import { clsx } from "clsx";
import type { HTMLAttributes, ReactElement } from "react";

import styles from "./Eyebrow.module.css";

type EyebrowProps = HTMLAttributes<HTMLParagraphElement>;

export function Eyebrow({ className, ...props }: EyebrowProps): ReactElement {
  return <p className={clsx(styles.eyebrow, className)} {...props} />;
}
