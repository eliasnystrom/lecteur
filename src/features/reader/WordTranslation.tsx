import type { ReactElement } from "react";

import type { WordDefinition } from "@/features/dictionary";

import styles from "./WordTranslation.module.css";

interface WordTranslationProps {
  definition: WordDefinition | undefined;
}

export function WordTranslation({ definition }: WordTranslationProps): ReactElement {
  return (
    <div className={styles.translation}>
      {definition ? (
        <>
          <span>English</span>
          <p>{definition.translation}</p>
          {definition.note && <small>{definition.note}</small>}
        </>
      ) : (
        <>
          <span>Sample dictionary</span>
          <p>No translation saved for this word yet.</p>
          <small>You can still add it to your vocabulary.</small>
        </>
      )}
    </div>
  );
}
