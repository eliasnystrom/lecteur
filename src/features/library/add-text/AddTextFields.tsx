import type { ReactElement } from "react";
import styles from "./AddTextFields.module.css";

interface AddTextFieldsProps {
  content: string;
  onContentChange: (content: string) => void;
  onTitleChange: (title: string) => void;
  title: string;
}

export function AddTextFields({
  content,
  onContentChange,
  onTitleChange,
  title,
}: AddTextFieldsProps): ReactElement {
  return (
    <>
      <label htmlFor="text-title">Title</label>
      <input
        id="text-title"
        onChange={(event) => onTitleChange(event.target.value)}
        placeholder="A name for this text"
        required
        type="text"
        value={title}
      />
      <label htmlFor="text-content">French text</label>
      <textarea
        id="text-content"
        minLength={40}
        onChange={(event) => onContentChange(event.target.value)}
        placeholder="Collez votre texte ici…"
        required
        rows={10}
        value={content}
      />
      <div className={styles.hint}>
        <span>Blank lines will begin a new paragraph.</span>
        <span>{content.trim().length} / 40 minimum</span>
      </div>
    </>
  );
}
