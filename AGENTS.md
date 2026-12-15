# AGENTS.md

These instructions apply to the entire repository.

## Project

Lecteur is a client-only React application written in TypeScript and built with Vite.

- `src/main.tsx` is the browser entry point and renders `App` in React strict mode.
- `src/App.tsx` is the current application root.
- `src/index.css` contains global styles and design tokens.
- Component-scoped styles use CSS Modules in `src/**/*.module.css`.
- Static files referenced by root-relative URLs belong in `public/`; importable source assets belong in `src/assets/`.
- `dist/` and `node_modules/` are generated and must not be committed.

The repository is still a small work in progress. Prefer extending the existing structure over introducing application-wide frameworks or abstractions without a clear need.

## Setup and commands

Use Node.js 26 and npm. Install the locked dependency set with:

```sh
npm ci
```

Common commands:

| Command                | Purpose                                                |
| ---------------------- | ------------------------------------------------------ |
| `npm run dev`          | Start the Vite development server                      |
| `npm run format`       | Format supported files with Oxfmt                      |
| `npm run format:check` | Check formatting without modifying files               |
| `npm run lint`         | Run type-aware Oxlint checks                           |
| `npm run lint:strict`  | Run Oxlint and fail on warnings                        |
| `npm run test:run`     | Run the Vitest suite once                              |
| `npm test`             | Run Vitest in watch mode                               |
| `npm run build`        | Type-check the project and create the production build |
| `npm run css-types`    | Regenerate CSS Module declarations                     |

For code changes, run the build and lint checks used by CI:

```sh
npm run format:check
npm run lint:strict
npm run test:run
npm run build
```

Use `npm run format` for formatting fixes rather than hand-formatting files differently from Oxfmt.

## TypeScript and React

- Keep changes compatible with the strict compiler checks in `tsconfig.app.json` and `tsconfig.node.json`, including unused-symbol and unchecked-index checks.
- Export React components as named function declarations unless an existing local pattern requires otherwise.
- Use inline `type` specifiers when importing types alongside values, as in `import { value, type Type } from "module"`.
- Preserve React Compiler compatibility; do not add manual memoization or compiler workarounds without a demonstrated reason.
- Keep accessible HTML semantics, labels, and keyboard behavior intact when changing UI.

## Styles

- Keep global resets, tokens, and element-level styling in `src/index.css`.
- Keep component-specific selectors in the corresponding `*.module.css` file.
- Import a CSS Module as `styles` and access its exported class names through `styles.className`.
- Do not edit `*.module.css.d.ts` files by hand. Regenerate them with `npm run css-types` after changing CSS Module exports.

## Tests

- Use Vitest with React Testing Library and the `happy-dom` environment configured in `vite.config.ts`.
- Co-locate tests with source files using `*.test.ts` or `*.test.tsx`.
- Prefer behavior-focused assertions through accessible roles, names, and user-visible text.
- Clean up rendered components after each test, and avoid implementation-detail assertions.

## Dependency and generated-file policy

- Add and update dependencies through npm so `package.json` and `package-lock.json` remain synchronized.
- Do not commit `dist/`, `node_modules/`, build metadata, or local editor configuration.
- Preserve unrelated user changes and keep fixes narrowly scoped to the requested behavior.
