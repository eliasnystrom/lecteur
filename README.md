# Lecteur

Lecteur is a client-only French reader with an offline sample dictionary and persistent vocabulary tracking. Read from the starter library or paste your own text, click French words for definitions, and mark them as **Learning** or **Known**.

## Getting started

Use Node.js 26 and npm 12:

```sh
npm ci
npm run dev
```

## Commands

| Command                 | Purpose                                                                          |
| ----------------------- | -------------------------------------------------------------------------------- |
| `npm run check`         | Format check, strict lint, build, and tests                                      |
| `npm run format`        | Format files (`format:check` checks without changes)                             |
| `npm run lint`          | Lint TypeScript, React, accessibility, and CSS (`lint:strict` fails on warnings) |
| `npm run lint:css`      | Check CSS (`lint:css:fix` applies supported fixes)                               |
| `npm test`              | Run tests in watch mode (`test:run` runs once)                                   |
| `npm run test:coverage` | Run tests once and generate a coverage report                                    |
| `npm run build`         | Type-check and create a production build                                         |
| `npm run css-types`     | Generate CSS Module types (also runs before development and builds)              |

## GitHub Actions

Pull requests, pushes to `main`, and manual runs share the same quality checks and
upload a coverage report. Only successful pushes to `main` deploy to GitHub Pages.

## Storage

Redux Persist saves imported texts, word statuses, and the theme preference in
`window.localStorage` under `persist:lecteur`.

## Source structure

```text
src/
  main.tsx     App entry point and store setup
  App.tsx      Application shell
  app/         Composition, routes, shell, and Redux store
  features/    Dictionary, library, reader, tokenizer, and vocabulary
  shared/      Reusable hooks, types, and UI primitives
  test/        Shared test helpers
```

Feature state uses Redux Toolkit slices; typed store hooks live in `src/app/store/`.

## Design foundation

Global visual tokens live in `src/tokens.css`, with light and dark palettes selected
through `html[data-theme]`. Reusable UI primitives live in `src/shared/ui/`.

See [AGENTS.md](./AGENTS.md) for repository-specific implementation conventions.
