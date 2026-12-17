import {
  useSelectedWord,
  type ReaderText,
  type SelectedWord,
  type SelectedWordModel,
  type TextSize,
  type WorkspaceView,
} from "@/features/reader";
import { useCallback, useEffect, useReducer, type Dispatch } from "react";
import { useMatch, useNavigate } from "react-router-dom";
import { APP_ROUTES, readerRoute } from "./routes/routes";

interface AppWorkspaceReducerState {
  focusMode: boolean;
  isAddingText: boolean;
  mobileSidebarOpen: boolean;
  showReaderHint: boolean;
  sidebarExpanded: boolean;
  textSize: TextSize;
}

export interface AppWorkspaceState extends AppWorkspaceReducerState {
  activeTextId: string | null;
  selectedWord: SelectedWord | null;
  view: WorkspaceView;
}

type AppWorkspaceAction =
  | { type: "close-add-text" }
  | { type: "close-mobile-sidebar" }
  | { type: "collapse-sidebar" }
  | { type: "cycle-text-size"; direction: "larger" | "smaller" }
  | { type: "expand-sidebar" }
  | { type: "open-add-text" }
  | { type: "open-library" }
  | { type: "open-mobile-sidebar" }
  | { type: "open-text" }
  | { type: "open-vocabulary" }
  | { type: "select-word" }
  | { type: "toggle-focus" };

const INITIAL_STATE: AppWorkspaceReducerState = {
  focusMode: false,
  isAddingText: false,
  mobileSidebarOpen: false,
  showReaderHint: true,
  sidebarExpanded: true,
  textSize: "medium",
};

function updateState(
  state: AppWorkspaceReducerState,
  update: Partial<AppWorkspaceReducerState>,
): AppWorkspaceReducerState {
  return Object.assign({}, state, update);
}

function openText(state: AppWorkspaceReducerState): AppWorkspaceReducerState {
  return updateState(state, {
    focusMode: false,
    mobileSidebarOpen: false,
    showReaderHint: true,
    sidebarExpanded: false,
  });
}

function openLibrary(state: AppWorkspaceReducerState): AppWorkspaceReducerState {
  return updateState(state, {
    focusMode: false,
    mobileSidebarOpen: false,
    sidebarExpanded: true,
  });
}

function selectWord(state: AppWorkspaceReducerState): AppWorkspaceReducerState {
  return updateState(state, {
    focusMode: false,
    showReaderHint: false,
  });
}

function cycleTextSize(
  state: AppWorkspaceReducerState,
  direction: "larger" | "smaller",
): AppWorkspaceReducerState {
  const sizes: TextSize[] = ["small", "medium", "large"];
  const currentIndex = sizes.indexOf(state.textSize);
  const nextIndex =
    direction === "larger"
      ? Math.min(currentIndex + 1, sizes.length - 1)
      : Math.max(currentIndex - 1, 0);

  return updateState(state, { textSize: sizes[nextIndex] ?? state.textSize });
}

export function appWorkspaceReducer(
  state: AppWorkspaceReducerState,
  action: AppWorkspaceAction,
): AppWorkspaceReducerState {
  switch (action.type) {
    case "close-add-text":
      return updateState(state, { isAddingText: false });
    case "close-mobile-sidebar":
      return updateState(state, { mobileSidebarOpen: false });
    case "collapse-sidebar":
      return updateState(state, { sidebarExpanded: false });
    case "cycle-text-size":
      return cycleTextSize(state, action.direction);
    case "expand-sidebar":
      return updateState(state, { sidebarExpanded: true });
    case "open-add-text":
      return updateState(state, { isAddingText: true });
    case "open-library":
      return openLibrary(state);
    case "open-mobile-sidebar":
      return updateState(state, { mobileSidebarOpen: true, sidebarExpanded: true });
    case "open-text":
      return openText(state);
    case "open-vocabulary":
      return updateState(state, {
        focusMode: false,
        mobileSidebarOpen: false,
      });
    case "select-word":
      return selectWord(state);
    case "toggle-focus":
      return updateState(state, {
        focusMode: !state.focusMode,
      });
    default:
      return state;
  }
}

export interface AppWorkspaceModel {
  clearSelectedWord: () => void;
  closeAddText: () => void;
  closeMobileSidebar: () => void;
  collapseSidebar: () => void;
  cycleTextSize: (direction: "larger" | "smaller") => void;
  expandSidebar: () => void;
  openAddText: () => void;
  openLibrary: () => void;
  openMobileSidebar: () => void;
  openText: (text: ReaderText) => void;
  openVocabulary: () => void;
  selectWord: (selection: SelectedWord) => void;
  state: AppWorkspaceState;
  toggleFocus: () => void;
}

function createAppWorkspaceModel(
  baseState: AppWorkspaceReducerState,
  selectedWord: SelectedWordModel,
  dispatch: Dispatch<AppWorkspaceAction>,
  routeState: Pick<AppWorkspaceState, "activeTextId" | "view">,
  navigate: (path: string) => void,
): AppWorkspaceModel {
  const state = Object.assign({}, baseState, {
    activeTextId: routeState.activeTextId,
    selectedWord: selectedWord.selectedWord,
    view: routeState.view,
  });

  return {
    clearSelectedWord: selectedWord.clearSelectedWord,
    closeAddText: () => dispatch({ type: "close-add-text" }),
    closeMobileSidebar: () => dispatch({ type: "close-mobile-sidebar" }),
    collapseSidebar: () => dispatch({ type: "collapse-sidebar" }),
    cycleTextSize: (direction) => dispatch({ direction, type: "cycle-text-size" }),
    expandSidebar: () => dispatch({ type: "expand-sidebar" }),
    openAddText: () => dispatch({ type: "open-add-text" }),
    openLibrary: () => {
      selectedWord.clearSelectedWord();
      dispatch({ type: "open-library" });
      navigate(APP_ROUTES.library);
    },
    openMobileSidebar: () => dispatch({ type: "open-mobile-sidebar" }),
    openText: (text) => {
      selectedWord.clearSelectedWord();
      dispatch({ type: "open-text" });
      navigate(readerRoute(text.id));
    },
    openVocabulary: () => {
      selectedWord.clearSelectedWord();
      dispatch({ type: "open-vocabulary" });
      navigate(APP_ROUTES.vocabulary);
    },
    selectWord: (selection) => {
      selectedWord.selectWord(selection);
      dispatch({ type: "select-word" });
    },
    state,
    toggleFocus: () => {
      selectedWord.clearSelectedWord();
      dispatch({ type: "toggle-focus" });
    },
  };
}

export function useAppWorkspace(): AppWorkspaceModel {
  const [state, dispatch] = useReducer(appWorkspaceReducer, INITIAL_STATE);
  const selectedWord = useSelectedWord();
  const { clearSelectedWord } = selectedWord;
  const routerNavigate = useNavigate();
  const navigate = useCallback(
    (path: string) => {
      void routerNavigate(path);
    },
    [routerNavigate],
  );
  const readerMatch = useMatch(APP_ROUTES.reader);
  const vocabularyMatch = useMatch(APP_ROUTES.vocabulary);
  const activeTextId = readerMatch?.params.textId ?? null;
  let view: WorkspaceView = "library";

  if (readerMatch !== null) {
    view = "reader";
  } else if (vocabularyMatch !== null) {
    view = "vocabulary";
  }

  useEffect(() => {
    clearSelectedWord();

    if (view === "reader") {
      if (activeTextId !== null) {
        dispatch({ type: "open-text" });
      }
    } else if (view === "library") {
      dispatch({ type: "open-library" });
    } else {
      dispatch({ type: "open-vocabulary" });
    }
  }, [activeTextId, clearSelectedWord, view]);

  return createAppWorkspaceModel(state, selectedWord, dispatch, { activeTextId, view }, navigate);
}
