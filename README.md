# Lecteur

Lecteur is a client-only French reader with an offline sample dictionary and persistent vocabulary tracking. Read from the starter library or paste your own text, click French words for definitions, and mark them as **Learning** or **Known**.

## Requirements

Use Node.js 26 and npm 12. Install the locked dependency set with `npm ci`.
Run `npm run dev` to start the development server.

## Quality checks

Run the complete local check with `npm run check`, or run each step separately:

- `npm run format:check`
- `npm run lint:strict`
- `npm run test:run`
- `npm run build` (type-check and production build)

## Formatting

Format the project with `npm run format`, or check formatting without changing files with `npm run format:check`.

## Linting

Run `npm run lint` for TypeScript, React, and accessibility checks with Oxlint plus CSS Module checks with Stylelint. Use `npm run lint:strict` to fail on Oxlint warnings.

Run `npm run lint:css` to check only CSS, or `npm run lint:css:fix` to apply supported automatic fixes. The lint configurations are maintained in `.oxlintrc.jsonc` and `stylelint.config.mjs`.

## Unit tests

Run `npm test` for Vitest watch mode, or `npm run test:run` for a single run.

## Storage

Persistence is isolated behind the `StorageBackend` and `AppStorage` interfaces in
`src/shared/storage/`. The default backend uses `window.localStorage`. To use another
store, implement `getItem` and `setItem`, call `createAppStorage`, and pass the result
to `<App storage={...} />`.

## Source structure

Domain behavior and feature-specific UI live under `src/features/`, including the
reader, vocabulary, and library features. Application composition lives in
`src/app/`; its UI shell and route table are grouped under `src/app/shell/` and
`src/app/routes/`. Reusable storage, hooks, and UI primitives live in `src/shared/`.

## Design foundation

Global semantic colors and shared visual values live in `src/tokens.css`. Light
and dark palettes are selected through `html[data-theme]`; component-specific
layout and artwork styles remain in colocated CSS Modules.

Reusable UI primitives live in `src/shared/ui/`:

- `Button` owns primary, secondary, light, and ghost action styles.
- `IconButton` owns accessible icon-only actions and their compact/outline variants.
- `Eyebrow` owns section-label typography.
- `StatusDot` represents Learning and Known states.

Feature-only cards, dialogs, form fields, and illustrations should keep their
CSS Modules beside the feature. A React primitive should be added only when it
gives multiple consumers consistent behavior or accessibility, not merely to wrap
repeated values.

## CSS Module types

`vite-css-modules` generates typed declarations with source maps before development
and builds. Run `npm run css-types` to regenerate them manually.

See [AGENTS.md](./AGENTS.md) for repository-specific implementation conventions.
