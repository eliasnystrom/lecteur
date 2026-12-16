import { useCallback, useState } from "react";
import type { SelectedWord } from "./types";

export interface SelectedWordModel {
  clearSelectedWord: () => void;
  selectWord: (selection: SelectedWord) => void;
  selectedWord: SelectedWord | null;
}

export function useSelectedWord(): SelectedWordModel {
  const [selectedWord, setSelectedWord] = useState<SelectedWord | null>(null);

  const clearSelectedWord = useCallback(() => {
    setSelectedWord(null);
  }, []);

  const selectWord = useCallback((selection: SelectedWord) => {
    setSelectedWord((current) => {
      const isSelected = current?.tokenId === selection.tokenId;
      return isSelected ? null : selection;
    });
  }, []);

  return { clearSelectedWord, selectedWord, selectWord };
}
