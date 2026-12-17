import { useState, type ReactElement, type SyntheticEvent } from "react";

import type { SavedTextDraft } from "@/features/reader";
import { Icon } from "@/shared/ui";

import { AddTextFields } from "./AddTextFields";

import styles from "./AddTextForm.module.css";
import buttonStyles from "@/shared/ui/Button.module.css";

interface AddTextFormProps {
  onClose: () => void;
  onSave: (draft: SavedTextDraft) => void;
}

export function AddTextForm({ onClose, onSave }: AddTextFormProps): ReactElement {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const isValid = title.trim().length > 0 && content.trim().length >= 40;

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (isValid) {
      onSave({ content: content.trim(), title: title.trim() });
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <AddTextFields
        content={content}
        onContentChange={setContent}
        onTitleChange={setTitle}
        title={title}
      />
      <footer>
        <button className={buttonStyles.ghost} onClick={onClose} type="button">
          Cancel
        </button>
        <button className={buttonStyles.primary} disabled={!isValid} type="submit">
          Save and read
          <Icon name="arrow" size={17} />
        </button>
      </footer>
    </form>
  );
}
