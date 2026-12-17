import type { ReactElement } from "react";
import { useId } from "react";

import type { SavedTextDraft } from "@/features/reader";
import { useModalDialog } from "@/shared/hooks";
import { Icon } from "@/shared/ui";

import { AddTextForm } from "./AddTextForm";

import styles from "./AddTextDialog.module.css";
import typographyStyles from "@/shared/ui/Typography.module.css";

interface AddTextDialogProps {
  onClose: () => void;
  onSave: (draft: SavedTextDraft) => void;
}

export function AddTextDialog({ onClose, onSave }: AddTextDialogProps): ReactElement {
  const descriptionId = useId();
  const headingId = useId();
  const { closeDialog, dialogRef } = useModalDialog(onClose);

  return (
    <dialog
      aria-describedby={descriptionId}
      aria-labelledby={headingId}
      className={styles.dialog}
      onCancel={event => {
        event.preventDefault();
        closeDialog();
      }}
      ref={dialogRef}
    >
      <header>
        <div>
          <p className={typographyStyles.eyebrow}>Bring your own French</p>
          <h2 id={headingId}>Add a text</h2>
        </div>
        <button aria-label="Close" onClick={closeDialog} type="button">
          <Icon name="close" size={19} />
        </button>
      </header>
      <p id={descriptionId}>
        Paste an article, a short story, or anything you would like to read. It stays in this
        browser.
      </p>
      <AddTextForm onClose={closeDialog} onSave={onSave} />
    </dialog>
  );
}
