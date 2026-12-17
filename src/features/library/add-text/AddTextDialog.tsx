import type { ReactElement } from "react";
import { useId } from "react";

import type { SavedTextDraft } from "@/features/reader";
import { useModalDialog } from "@/shared/hooks";
import { Eyebrow, IconButton } from "@/shared/ui";

import { AddTextForm } from "./AddTextForm";

import styles from "./AddTextDialog.module.css";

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
          <Eyebrow>Bring your own French</Eyebrow>
          <h2 id={headingId}>Add a text</h2>
        </div>
        <IconButton icon="close" iconSize={19} label="Close" onClick={closeDialog} />
      </header>
      <p id={descriptionId}>
        Paste an article, a short story, or anything you would like to read. It stays in this
        browser.
      </p>
      <AddTextForm onClose={closeDialog} onSave={onSave} />
    </dialog>
  );
}
