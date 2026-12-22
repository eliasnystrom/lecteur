import { useCallback } from "react";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { workspaceActions } from "@/app/workspaceSlice";

import type { SelectedWord } from "./types";

export interface SelectedWordModel {
  clearSelectedWord: () => void;
  selectWord: (selection: SelectedWord) => void;
  selectedWord: SelectedWord | undefined;
}

export function useSelectedWord(): SelectedWordModel {
  const dispatch = useAppDispatch();
  const selectedWord = useAppSelector(state => state.workspace.selectedWord);

  const clearSelectedWord = useCallback(() => {
    dispatch(workspaceActions.clearSelectedWord());
  }, [dispatch]);

  const selectWord = useCallback(
    (selection: SelectedWord) => {
      dispatch(workspaceActions.selectWord(selection));
    },
    [dispatch],
  );

  return { clearSelectedWord, selectedWord, selectWord };
}
