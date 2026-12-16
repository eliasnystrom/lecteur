import type { AppStorage } from "@/shared/storage";
import { useEffect, useState } from "react";
import { SAMPLE_TEXTS } from "./data";
import type { ReaderText, SavedTextDraft } from "./types";
import { createCustomText } from "./utils";

export interface ReaderTextsModel {
  addText: (draft: SavedTextDraft) => ReaderText;
  texts: ReaderText[];
}

export function useReaderTexts(storage: AppStorage): ReaderTextsModel {
  const [customTexts, setCustomTexts] = useState<ReaderText[]>(storage.readCustomTexts);

  useEffect(() => {
    storage.storeCustomTexts(customTexts);
  }, [customTexts, storage]);

  function addText(draft: SavedTextDraft): ReaderText {
    const text = createCustomText(draft);
    setCustomTexts((current) => current.with(0, text));
    return text;
  }

  return { addText, texts: [...customTexts, ...SAMPLE_TEXTS] };
}
