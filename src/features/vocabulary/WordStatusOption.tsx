import { clsx } from "clsx";
import type { ReactElement } from "react";

import { Icon } from "@/shared/ui";

import type { LearningStatus } from "./types";

import styles from "./WordStatusOption.module.css";

interface WordStatusOptionProps {
  onSetStatus: (status: LearningStatus | undefined) => void;
  option: LearningStatus;
  status: LearningStatus | undefined;
}

const OPTION_COPY = {
  known: {
    className: styles.known,
    description: "I understand it",
    label: "Known",
  },
  learning: {
    className: styles.learning,
    description: "Keep it in view",
    label: "Learning",
  },
} satisfies Record<LearningStatus, { className: string; description: string; label: string }>;

export function WordStatusOption({
  onSetStatus,
  option,
  status,
}: WordStatusOptionProps): ReactElement {
  const copy = OPTION_COPY[option];
  const isActive = status === option;

  return (
    <button
      aria-pressed={isActive}
      className={clsx(styles.option, copy.className)}
      onClick={() => onSetStatus(isActive ? undefined : option)}
      type="button"
    >
      <span>{option === "learning" ? "+" : <Icon name="check" size={18} />}</span>
      <strong>{copy.label}</strong>
      <small>{copy.description}</small>
    </button>
  );
}
