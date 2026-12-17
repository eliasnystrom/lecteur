import { clsx } from "clsx";
import type { ButtonHTMLAttributes, ReactElement } from "react";

import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "light" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  className,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps): ReactElement {
  return (
    <button
      className={clsx(styles.button, styles[variant], className)}
      type={type} // oxlint-disable-line react/button-has-type
      {...props}
    />
  );
}
