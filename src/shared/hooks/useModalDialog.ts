import { useEffect, useRef, type RefObject } from "react";

export function useModalDialog(onClose: () => void): {
  closeDialog: () => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
} {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }

    dialog.showModal();
    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  function closeDialog(): void {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    onClose();
  }

  return { closeDialog, dialogRef };
}
