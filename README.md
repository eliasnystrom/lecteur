# Lecteur

Lecteur is a client-only French reader with an offline sample dictionary and persistent vocabulary tracking. Read from the starter library or paste your own text, click French words for definitions, and mark them as **Learning** or **Known**.

## Formatting

Format the project with `npm run format`, or check formatting without changing files with `npm run format:check`.

## Linting

Run `npm run lint` to check the project with Oxlint. The lint configuration is maintained in `.oxlintrc.jsonc`.

## Unit tests

Run `npm test` for Vitest watch mode, or `npm run test:run` for a single run.

## CSS Modules

The app keeps global styles in `src/index.css` and component-scoped styles in `*.module.css` files. `vite-css-modules` patches Vite's CSS Module handling and generates typed declarations with source maps.

Import a module as `import styles from './App.module.css'` and reference classes through `styles.className`. Run `npm run css-types` to regenerate declarations for CSS Modules without starting Vite.
