import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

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
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
