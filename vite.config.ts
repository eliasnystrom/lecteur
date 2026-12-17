import { fileURLToPath, URL } from "node:url";

import react from "@vitejs/plugin-react";
import { patchCssModules } from "vite-css-modules";
import { defineConfig } from "vitest/config";

// https://vite.dev/config/
export default defineConfig({
  base: "/lecteur/",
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
    clearMocks: true,
    restoreMocks: true,
    setupFiles: ["./src/test/setup.ts"],
  },
});
