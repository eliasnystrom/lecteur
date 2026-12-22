import { useCallback, useEffect } from "react";
import { useMatch, useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { workspaceActions, workspaceReducer, type WorkspaceState } from "@/app/workspaceSlice";
import {
  useSelectedWord,
  type ReaderText,
  type SelectedWord,
  type SelectedWordModel,
  type WorkspaceView,
} from "@/features/reader";

import { APP_ROUTES, readerRoute } from "./routes/routes";

export interface AppWorkspaceState extends WorkspaceState {
  activeTextId: string | null;
  view: WorkspaceView;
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

export const appWorkspaceReducer = workspaceReducer;

function createWorkspaceControls(
  dispatch: ReturnType<typeof useAppDispatch>,
): Pick<
  AppWorkspaceModel,
  | "closeAddText"
  | "closeMobileSidebar"
  | "collapseSidebar"
  | "cycleTextSize"
  | "expandSidebar"
  | "openAddText"
  | "openMobileSidebar"
> {
  return {
    closeAddText: () => {
      dispatch(workspaceActions.closeAddText());
    },
    closeMobileSidebar: () => {
      dispatch(workspaceActions.closeMobileSidebar());
    },
    collapseSidebar: () => {
      dispatch(workspaceActions.collapseSidebar());
    },
    cycleTextSize: direction => {
      dispatch(workspaceActions.cycleTextSize(direction));
    },
    expandSidebar: () => {
      dispatch(workspaceActions.expandSidebar());
    },
    openAddText: () => {
      dispatch(workspaceActions.openAddText());
    },
    openMobileSidebar: () => {
      dispatch(workspaceActions.openMobileSidebar());
    },
  };
}

function createAppWorkspaceModel(
  baseState: WorkspaceState,
  selectedWord: SelectedWordModel,
  routeState: Pick<AppWorkspaceState, "activeTextId" | "view">,
  navigate: (path: string) => void,
  dispatch: ReturnType<typeof useAppDispatch>,
): AppWorkspaceModel {
  const state = Object.assign({}, baseState, routeState);

  return {
    ...createWorkspaceControls(dispatch),
    clearSelectedWord: selectedWord.clearSelectedWord,
    openLibrary: () => {
      selectedWord.clearSelectedWord();
      dispatch(workspaceActions.openLibrary());
      navigate(APP_ROUTES.library);
    },
    openText: text => {
      selectedWord.clearSelectedWord();
      dispatch(workspaceActions.openText());
      navigate(readerRoute(text.id));
    },
    openVocabulary: () => {
      selectedWord.clearSelectedWord();
      dispatch(workspaceActions.openVocabulary());
      navigate(APP_ROUTES.vocabulary);
    },
    selectWord: selectedWord.selectWord,
    state,
    toggleFocus: () => {
      selectedWord.clearSelectedWord();
      dispatch(workspaceActions.toggleFocus());
    },
  };
}

export function useAppWorkspace(): AppWorkspaceModel {
  const dispatch = useAppDispatch();
  const workspaceState = useAppSelector(state => state.workspace);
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
        dispatch(workspaceActions.openText());
      }
    } else if (view === "library") {
      dispatch(workspaceActions.openLibrary());
    } else {
      dispatch(workspaceActions.openVocabulary());
    }
  }, [activeTextId, clearSelectedWord, dispatch, view]);

  return createAppWorkspaceModel(
    workspaceState,
    selectedWord,
    { activeTextId, view },
    navigate,
    dispatch,
  );
}
