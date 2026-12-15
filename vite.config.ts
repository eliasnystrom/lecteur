import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vitest/config";
import { patchCssModules } from "vite-css-modules";

// https://vite.dev/config/
// oxlint-disable-next-line import/no-default-export
export default defineConfig({
  plugins: [
    react({ compiler: true }),
    patchCssModules({
      generateSourceTypes: true,
      declarationMap: true,
    }),
  ],
  css: {
    modules: {
      localsConvention: "camelCase",
    },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "happy-dom",
  },
});
