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

import { useAppWorkspace, type AppWorkspaceModel } from "./useAppWorkspace";

const dictionary = loadDictionary();

function readStatus(statuses: WordStatuses, key: string | undefined): LearningStatus | undefined {
  return key ? statuses[key] : undefined;
}

export interface LecteurApplicationModel {
  activeText: ReaderText | undefined;
  reader: ReaderTextsModel;
  saveAndReadText: (draft: SavedTextDraft) => void;
  selectedDefinition: WordDefinition | undefined;
  selectedStatus: LearningStatus | undefined;
  theme: ThemeModel;
  vocabulary: VocabularyStore;
  workspace: AppWorkspaceModel;
}

export function useLecteurApplication(): LecteurApplicationModel {
  const reader = useReaderTexts();
  const theme = useTheme();
  const vocabulary = useVocabularyStore();
  const workspace = useAppWorkspace();
  const { activeTextId, selectedWord } = workspace.state;
  const activeText = reader.texts.find(text => text.id === activeTextId);
  const selectedKey = selectedWord ? normalizeWord(selectedWord.word) : undefined;
  const selectedDefinition = selectedKey ? lookup(dictionary, selectedKey) : undefined;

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
