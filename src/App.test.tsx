import { render, screen, within, type RenderResult } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";

import { createAppStorage, type AppStorage, type StorageBackend } from "@/shared/storage";

import { App } from "./App";

interface RenderAppOptions {
  initialEntry?: string;
  storage?: AppStorage;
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

function renderApp({ initialEntry = "/", storage }: RenderAppOptions = {}): RenderResult {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App storage={storage} />
      <CurrentPath />
      <HistoryBackButton />
    </MemoryRouter>,
  );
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

describe("App", () => {
  it("keeps generated ids unique across mounted app trees", async () => {
    const user = userEvent.setup();
    const firstApp = renderApp();
    const secondApp = renderApp();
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
    renderApp();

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
  }, 10_000);

  it("supports text import and explicit theme choices", async () => {
    const user = userEvent.setup();
    renderApp();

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

  it("supports direct reader routes", () => {
    renderApp({ initialEntry: "/read/une-lettre-de-marseille" });

    expect(screen.getByRole("heading", { name: "Une lettre de Marseille" })).toBeInTheDocument();
  }, 10_000);

  it("keeps workspace navigation in browser history", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("button", { name: "Open Le café du matin" }));
    await user.click(screen.getByRole("button", { name: "Go to library" }));
    await user.click(screen.getByRole("button", { name: "Back in history" }));

    expect(screen.getByTestId("current-path")).toHaveTextContent("/read/le-cafe-du-matin");
    expect(screen.getByRole("heading", { name: "Le café du matin" })).toBeInTheDocument();
  }, 10_000);

  it("redirects unknown reader routes to the library", async () => {
    renderApp({ initialEntry: "/read/not-a-text" });

    expect(
      await screen.findByRole("heading", { name: "Read slowly. Learn naturally." }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("current-path")).toHaveTextContent("/");
  }, 10_000);
});

describe("App storage", () => {
  it("supports a replacement storage backend", async () => {
    const user = userEvent.setup();
    const values = new Map<string, string>([["lecteur:theme", JSON.stringify("dark")]]);
    const backend: StorageBackend = {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    };

    renderApp({ storage: createAppStorage(backend) });

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await user.click(screen.getByRole("button", { name: "Light theme" }));

    expect(values.get("lecteur:theme")).toBe(JSON.stringify("light"));
    expect(window.localStorage.getItem("lecteur:theme")).toBeNull();
  }, 10_000);
});
