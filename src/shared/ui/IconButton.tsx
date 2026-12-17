import { clsx } from "clsx";
import type { ButtonHTMLAttributes, ReactElement } from "react";

import type { IconName } from "@/shared/types";

import { Icon } from "./Icon";

import styles from "./IconButton.module.css";

export type IconButtonVariant = "quiet" | "outline";

interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-label" | "children"
> {
  icon: IconName;
  label: string;
  iconSize?: number;
  variant?: IconButtonVariant;
}

export function IconButton({
  className,
  icon,
  iconSize = 18,
  label,
  title,
  type = "button",
  variant = "quiet",
  ...props
}: IconButtonProps): ReactElement {
  return (
    <button
      aria-label={label}
      className={clsx(styles.button, styles[variant], className)}
      title={title ?? label}
      type={type === "submit" ? "submit" : type === "reset" ? "reset" : "button"}
      {...props}
    >
      <Icon name={icon} size={iconSize} />
    </button>
  );
}
