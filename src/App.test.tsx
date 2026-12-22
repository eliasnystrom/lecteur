import { act, render, screen, waitFor, within, type RenderResult } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { Provider } from "react-redux";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";
import type { Storage } from "redux-persist";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { browserStorage, createAppStore, type AppStore } from "@/app/store";
import { createCustomText } from "@/features/reader/utils";
import { createMemoryStorage, serializedFixture } from "@/test/persistedStorage";

import { App } from "./App";

interface RenderAppOptions {
  initialEntry?: string;
  onResetSavedData?: () => Promise<void>;
  storage?: Storage;
}

function CurrentPath(): ReactElement {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
}

function HistoryBackButton(): ReactElement {
  const navigate = useNavigate();
  return (
    <button onClick={() => void navigate(-1)} type="button">
      Back in history
    </button>
  );
}

function renderAppTree({
  initialEntry = "/",
  onResetSavedData = async () => {
    await Promise.resolve();
  },
  storage = browserStorage,
}: RenderAppOptions = {}): {
  result: RenderResult;
  store: AppStore;
} {
  const { store } = createAppStore(storage);

  return {
    result: render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[initialEntry]}>
          <App onResetSavedData={onResetSavedData} />
          <CurrentPath />
          <HistoryBackButton />
        </MemoryRouter>
      </Provider>,
    ),
    store,
  };
}

async function renderApp(options: RenderAppOptions = {}): Promise<RenderResult> {
  const { result, store } = renderAppTree(options);
  await waitFor(() => expect(store.getState().persistence.loadStatus).toBe("ready"));
  return result;
}

function getDomIds(containers: HTMLElement[]): string[] {
  return containers.flatMap(container =>
    Array.from(container.querySelectorAll<HTMLElement>("[id]"), element => element.id),
  );
}

beforeEach(() => {
  window.localStorage.clear();
  delete document.documentElement.dataset.theme;
  document.documentElement.style.colorScheme = "";
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("App", () => {
  it("keeps generated ids unique across mounted app trees", async () => {
    const user = userEvent.setup();
    const firstApp = await renderApp();
    const secondApp = await renderApp();
    const apps = [firstApp, secondApp];
    const containers = apps.map(app => app.container);
    const libraryIds = getDomIds(containers);

    expect(libraryIds).toHaveLength(new Set(libraryIds).size);

    await user.click(within(firstApp.container).getByRole("button", { name: "Add your text" }));
    await user.click(within(secondApp.container).getByRole("button", { name: "Add your text" }));
    const dialogIds = getDomIds(containers);
    expect(dialogIds).toHaveLength(new Set(dialogIds).size);

    await user.click(within(firstApp.container).getByRole("button", { name: "Close" }));
    await user.click(within(secondApp.container).getByRole("button", { name: "Close" }));
    await user.click(
      within(firstApp.container).getByRole("button", { name: "Open Le café du matin" }),
    );
    await user.click(
      within(secondApp.container).getByRole("button", { name: "Open Le café du matin" }),
    );
    const readerIds = getDomIds(containers);
    expect(readerIds).toHaveLength(new Set(readerIds).size);

    await user.click(within(firstApp.container).getByRole("button", { name: "Look up réverbère" }));
    await user.click(
      within(secondApp.container).getByRole("button", { name: "Look up réverbère" }),
    );
    const popoverIds = getDomIds(containers);
    expect(popoverIds).toHaveLength(new Set(popoverIds).size);
  }, 20_000);

  it("opens a text and lets the reader mark a word as learning", async () => {
    const user = userEvent.setup();
    await renderApp();

    expect(
      screen.getByRole("heading", { name: "Read slowly. Learn naturally." }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open Le café du matin" }));

    expect(screen.getByTestId("current-path")).toHaveTextContent("/read/le-cafe-du-matin");
    expect(screen.getByRole("heading", { name: "Le café du matin" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Look up réverbère" }));

    expect(screen.getByRole("heading", { name: "réverbère" })).toBeInTheDocument();
    expect(screen.getByText("streetlamp")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Learning Keep it in view/u }));

    expect(screen.getByRole("button", { name: /Learning Keep it in view/u })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "Look up réverbère" })).toHaveAttribute(
      "data-status",
      "learning",
    );
    await user.click(screen.getByRole("button", { name: "Leave unmarked" }));

    expect(screen.getByText("It is currently unmarked.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Look up réverbère" })).toHaveAttribute(
      "data-status",
      "unmarked",
    );
  }, 10_000);

  it("supports text import and explicit theme choices", async () => {
    const user = userEvent.setup();
    await renderApp();

    await user.click(screen.getByRole("button", { name: "Dark theme" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");

    await user.click(screen.getByRole("button", { name: "Add your text" }));
    await user.type(screen.getByLabelText("Title"), "Mon premier texte");
    await user.type(
      screen.getByLabelText("French text"),
      "Aujourd’hui, je commence un nouveau livre en français. Chaque page me donne une nouvelle occasion d’apprendre.",
    );
    await user.click(screen.getByRole("button", { name: "Save and read" }));

    expect(screen.getByRole("heading", { name: "Mon premier texte" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Look up Aujourd’hui" })).toBeInTheDocument();
  }, 10_000);

  it("supports direct reader routes", async () => {
    await renderApp({ initialEntry: "/read/une-lettre-de-marseille" });

    expect(screen.getByRole("heading", { name: "Une lettre de Marseille" })).toBeInTheDocument();
  }, 10_000);

  it("keeps workspace navigation in browser history", async () => {
    const user = userEvent.setup();
    await renderApp();

    await user.click(screen.getByRole("button", { name: "Open Le café du matin" }));
    await user.click(screen.getByRole("button", { name: "Go to library" }));
    await user.click(screen.getByRole("button", { name: "Back in history" }));

    expect(screen.getByTestId("current-path")).toHaveTextContent("/read/le-cafe-du-matin");
    expect(screen.getByRole("heading", { name: "Le café du matin" })).toBeInTheDocument();
  }, 10_000);

  it("redirects unknown reader routes to the library", async () => {
    await renderApp({ initialEntry: "/read/not-a-text" });

    expect(
      await screen.findByRole("heading", { name: "Read slowly. Learn naturally." }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("current-path")).toHaveTextContent("/");
  }, 10_000);
});

describe("App storage", () => {
  it("supports a replacement storage backend", async () => {
    const user = userEvent.setup();
    const { storage, values } = createMemoryStorage(serializedFixture({ preference: "dark" }));

    await renderApp({ storage });

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await user.click(screen.getByRole("button", { name: "Light theme" }));

    await waitFor(() => expect(values.get("persist:lecteur")).toContain('\\"light\\"'));
    expect(window.localStorage.getItem("persist:lecteur")).toBeNull();
  }, 10_000);

  it("keeps a custom reader route while saved data is loading", async () => {
    const savedText = createCustomText({ content: "Bonjour.", title: "Saved text" });
    const read = Promise.withResolvers<string | null>();
    const storage: Storage = {
      getItem: async () => {
        const value = await read.promise;
        return value;
      },
      removeItem: () => null,
      setItem: () => null,
    };
    renderAppTree({ initialEntry: `/read/${savedText.id}`, storage });

    expect(screen.getByText("Loading your saved reading data...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Dark theme" })).toBeDisabled();
    expect(screen.getByTestId("current-path")).toHaveTextContent(`/read/${savedText.id}`);

    act(() => read.resolve(serializedFixture({ texts: [savedText] })));

    expect(await screen.findByRole("heading", { name: "Saved text" })).toBeInTheDocument();
    expect(screen.getByTestId("current-path")).toHaveTextContent(`/read/${savedText.id}`);
  }, 10_000);

  it("reports a storage read failure and keeps saved-data controls disabled", async () => {
    vi.spyOn(console, "error").mockImplementation(vi.fn());
    const read = Promise.withResolvers<string | null>();
    const setItem = vi.fn();
    const storage: Storage = {
      getItem: async () => {
        const value = await read.promise;
        return value;
      },
      removeItem: () => null,
      setItem,
    };
    renderAppTree({ storage });
    act(() => read.reject(new Error("Storage unavailable")));

    expect(await screen.findByRole("alert")).toHaveTextContent("Could not load");
    expect(screen.getByRole("button", { name: "Dark theme" })).toBeDisabled();
    expect(setItem).not.toHaveBeenCalled();
  });

  it("confirms before resetting saved data and reports reset failures", async () => {
    const user = userEvent.setup();
    vi.spyOn(console, "error").mockImplementation(vi.fn());
    const onResetSavedData = vi.fn<() => Promise<void>>().mockResolvedValue();
    const storage: Storage = {
      getItem: () => "{",
      removeItem: () => null,
      setItem: () => null,
    };
    renderAppTree({ onResetSavedData, storage });

    const resetButton = await screen.findByRole("button", { name: "Reset saved data" });
    await user.click(resetButton);
    expect(onResetSavedData).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    const reopenedResetButton = screen.getByRole("button", { name: "Reset saved data" });
    expect(reopenedResetButton).toBeInTheDocument();

    await user.click(reopenedResetButton);
    onResetSavedData.mockRejectedValueOnce(new Error("Could not remove data"));
    await user.click(screen.getByRole("button", { name: "Delete saved data" }));

    expect(onResetSavedData).toHaveBeenCalledTimes(1);
    expect(await screen.findByText(/Could not reset saved data/u)).toHaveTextContent(
      "Could not reset saved data: Could not remove data",
    );
    expect(resetButton).toBeEnabled();
  });

  it("reports a storage write failure", async () => {
    vi.spyOn(console, "error").mockImplementation(vi.fn());
    const storage: Storage = {
      getItem: () => null,
      removeItem: () => null,
      setItem: () => {
        throw new Error("Storage is full");
      },
    };
    await renderApp({ storage });

    expect(await screen.findByRole("alert")).toHaveTextContent("Could not save your reading data");
    expect(screen.getByRole("alert")).toHaveTextContent("Storage is full");
  });
});
