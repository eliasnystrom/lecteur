import type { ReactElement } from "react";

import type { AppWorkspaceModel } from "@/app/useAppWorkspace";
import type { ReaderTextsModel } from "@/features/reader";
import { Icon } from "@/shared/ui";

import styles from "./TextList.module.css";

interface TextListProps {
  reader: ReaderTextsModel;
  workspace: AppWorkspaceModel;
}

export function TextList({ reader, workspace }: TextListProps): ReactElement {
  return (
    <section className={styles.texts}>
      <div className={styles.heading}>
        <span>Your texts</span>
        <button aria-label="Add a text" onClick={workspace.openAddText} type="button">
          <Icon name="plus" size={17} />
        </button>
      </div>
      <div className={styles.list}>
        {reader.texts.map(text => (
          <button
            aria-label={`Read ${text.title}`}
            aria-current={
              workspace.state.activeTextId === text.id && workspace.state.view === "reader"
                ? "page"
                : false
            }
            className={styles.button}
            key={text.id}
            onClick={() => workspace.openText(text)}
            type="button"
          >
            <span className={styles.dot} data-mood={text.mood} />
            <span>
              <strong>{text.title}</strong>
              <small>{text.difficulty}</small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
