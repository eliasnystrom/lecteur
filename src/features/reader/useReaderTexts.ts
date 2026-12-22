import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { SAMPLE_TEXTS } from "./data";
import { readerActions } from "./readerSlice";
import type { ReaderText, SavedTextDraft } from "./types";
import { createCustomText } from "./utils";

export interface ReaderTextsModel {
  addText: (draft: SavedTextDraft) => ReaderText;
  texts: ReaderText[];
}

export function useReaderTexts(): ReaderTextsModel {
  const dispatch = useAppDispatch();
  const customTexts = useAppSelector(state => state.reader.customTexts);

  function addText(draft: SavedTextDraft): ReaderText {
    const text = createCustomText(draft);
    dispatch(readerActions.customTextAdded(text));
    return text;
  }

  return { addText, texts: [...customTexts, ...SAMPLE_TEXTS] };
}
