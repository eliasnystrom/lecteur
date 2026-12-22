# AGENTS.md

These repository-wide instructions are for coding agents and contributors making
changes to the codebase.

## Document purposes

- `README.md` is the project-facing guide: what Lecteur does, how to set it up,
  which commands to run, and how its public architecture and extension points work.
- `AGENTS.md` is the implementation guide: repository-specific constraints and
  conventions that apply while changing code.
- Keep information in one authoritative document. Do not copy the same guidance, or
  equivalent paraphrases, into both documents. Link to the other document when
  context is needed.
- Put setup and command documentation in `README.md`; put coding conventions and
  change-making constraints here in `AGENTS.md`.

## Project

- Prefer extending the existing structure over introducing application-wide frameworks or abstractions without a clear need.
- Use React `useId` for component-owned DOM IDs, and pass an ID to a child when the
  relationship crosses component boundaries.
- Add a shared React primitive only when it provides consistent behavior or
  accessibility to multiple consumers, not merely to wrap repeated values.
- Use `property?: T` when a property may be omitted, `property: T | undefined`
  when a key is always present but its value may be absent, and
  `property?: T | undefined` only when both omission and an explicit
  `undefined` are intentional.
- Prefer `undefined` for app-owned absence. Retain `null` for React and DOM
  APIs, browser/storage boundaries, and meaningful external contracts.
- Prefer a simple truthy/falsy check for absence. Be explicit with
  `!== undefined`, `!== null`, or an equality check only when a falsy value
  is valid and must not be treated as absent.

## Persisted data

- For each incompatible persisted-schema change, increment `PERSIST_VERSION` and
  add a migration keyed by its destination version in `src/app/store/migrations.ts`.
- Retain migrations for all released versions and preserve `_persist` metadata
  while transforming the saved slices.
- Update the current schema validator and test upgrades from every released
  version, including skipped releases and failure cases.
- Missing migrations, unsupported versions, and invalid migrated data must stop
  loading without overwriting saved data.

## CSS Modules

- Keep component-specific styles in a colocated `<Component>.module.css` file and import it
  relative to the component. For example, `WordPopover.tsx` owns
  `WordPopover.module.css`.
- Use module-local class names without repeating the component or feature name. For
  example, `Reader.module.css` exposes `view` and `column`, not `reader-view` and
  `reader-column`.
- Use CSS nesting for descendant, state, variant, and responsive selectors owned by a
  class instead of repeating their parent selector.
- Reserve `src/App.module.css` for `App.tsx` shell and theme styles. Do not import it from
  child components.
- Put reusable styles in a separate CSS Module at the narrowest shared location. Only
  genuinely cross-feature UI styles belong in `src/shared/`.
- Keep `src/index.css` limited to document-level global resets and behavior.

## Working changes

- Preserve unrelated user changes and keep fixes narrowly scoped to the requested behavior.
