import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import { createAppStore } from "@/app/store";

import { App } from "./App";

import "./tokens.css";
import "./index.css";

const root = document.querySelector("#root");

if (!root) {
  throw new Error("Root element not found");
}

const queryPrefix = "?/";
const queryIndex = window.location.search.indexOf(queryPrefix);
const basePath = import.meta.env.BASE_URL;
const { store, persistor } = createAppStore();

async function resetSavedData(): Promise<void> {
  await persistor.purge();
  window.location.reload();
}

window.addEventListener("pagehide", () => {
  void persistor.flush().catch((error: unknown) => {
    console.error("Could not save reading data before leaving.", error);
  });
});

if (queryIndex !== -1) {
  const routeAndQuery = window.location.search.slice(queryIndex + queryPrefix.length);
  const [route, ...queryParts] = routeAndQuery.split("&");
  const query = queryParts.join("&");
  window.history.replaceState(
    null,
    "",
    basePath + route + (query ? `?${query}` : "") + window.location.hash,
  );
}

createRoot(root).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App onResetSavedData={resetSavedData} />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
