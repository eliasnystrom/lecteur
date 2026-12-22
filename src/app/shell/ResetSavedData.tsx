import { useState, type ReactElement } from "react";

import { Button } from "@/shared/ui";

import styles from "./ResetSavedData.module.css";

interface ResetSavedDataProps {
  onReset: () => Promise<void>;
}

export function ResetSavedData({ onReset }: ResetSavedDataProps): ReactElement {
  const [confirming, setConfirming] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);
  const [resetting, setResetting] = useState(false);

  async function reset(): Promise<void> {
    setResetError(null);
    setResetting(true);
    try {
      await onReset();
    } catch (error) {
      setResetError(Error.isError(error) ? error.message : String(error));
      setResetting(false);
    }
  }

  if (!confirming) {
    return <Button onClick={() => setConfirming(true)}>Reset saved data</Button>;
  }

  return (
    <div className={styles.confirmation}>
      <p>Delete imported texts, word statuses, and theme preferences?</p>
      <div className={styles.actions}>
        <Button disabled={resetting} onClick={() => setConfirming(false)} variant="secondary">
          Cancel
        </Button>
        <Button disabled={resetting} onClick={() => void reset()}>
          {resetting ? "Resetting..." : "Delete saved data"}
        </Button>
      </div>
      {resetError !== null && <p role="alert">Could not reset saved data: {resetError}</p>}
    </div>
  );
}
