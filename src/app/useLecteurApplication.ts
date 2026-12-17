import { loadDictionary, lookup, type WordDefinition } from "@/features/dictionary";
import {
  useReaderTexts,
  type ReaderText,
  type ReaderTextsModel,
  type SavedTextDraft,
} from "@/features/reader";
import { normalizeWord } from "@/features/tokenizer";
import {
  useVocabularyStore,
  type LearningStatus,
  type VocabularyStore,
  type WordStatuses,
} from "@/features/vocabulary";
import { useTheme, type ThemeModel } from "@/shared/hooks";
import type { AppStorage } from "@/shared/storage";
import { useAppWorkspace, type AppWorkspaceModel } from "./useAppWorkspace";

const dictionary = loadDictionary();

function readStatus(statuses: WordStatuses, key: string | null): LearningStatus | null {
  return key === null ? null : (statuses[key] ?? null);
}

export interface LecteurApplicationModel {
  activeText: ReaderText | null;
  reader: ReaderTextsModel;
  saveAndReadText: (draft: SavedTextDraft) => void;
  selectedDefinition: WordDefinition | null;
  selectedStatus: LearningStatus | null;
  theme: ThemeModel;
  vocabulary: VocabularyStore;
  workspace: AppWorkspaceModel;
}

export function useLecteurApplication(storage: AppStorage): LecteurApplicationModel {
  const reader = useReaderTexts(storage);
  const theme = useTheme(storage);
  const vocabulary = useVocabularyStore(storage);
  const workspace = useAppWorkspace();
  const { activeTextId, selectedWord } = workspace.state;
  const activeText = reader.texts.find((text) => text.id === activeTextId) ?? null;
  const selectedKey = selectedWord === null ? null : normalizeWord(selectedWord.word);
  const selectedDefinition = selectedKey === null ? null : lookup(dictionary, selectedKey);

  function saveAndReadText(draft: SavedTextDraft): void {
    const text = reader.addText(draft);
    workspace.closeAddText();
    workspace.openText(text);
  }

  return {
    activeText,
    reader,
    saveAndReadText,
    selectedDefinition,
    selectedStatus: readStatus(vocabulary.statuses, selectedKey),
    theme,
    vocabulary,
    workspace,
  };
}
