import type { ReactElement } from "react";

import { useAppSelector } from "@/app/store/hooks";

import { ResetSavedData } from "./ResetSavedData";

import styles from "./PersistenceStatus.module.css";

interface PersistenceStatusProps {
  mainId: string;
  onResetSavedData: () => Promise<void>;
}

export function PersistenceStatus({
  mainId,
  onResetSavedData,
}: PersistenceStatusProps): ReactElement {
  const { loadStatus, writeError } = useAppSelector(state => state.persistence);

  return (
    <>
      {writeError !== null && (
        <p className={styles.notice} role="alert">
          Could not save your reading data: {writeError}
        </p>
      )}
      {loadStatus !== "ready" && (
        <main id={mainId} className={styles.main} tabIndex={-1}>
          {loadStatus === "loading" ? (
            <output>Loading your saved reading data...</output>
          ) : (
            <div>
              <p role="alert">
                Could not load your saved reading data. Reset it to continue, or reload after fixing
                the storage problem.
              </p>
              <ResetSavedData onReset={onResetSavedData} />
            </div>
          )}
        </main>
      )}
    </>
  );
}
