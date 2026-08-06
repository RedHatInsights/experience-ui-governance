# Architecture

## Feature Islands

Feature islands own their routes, components, data hooks, and mocks. Each feature island has a README explaining what it owns, what APIs it calls, and any non-obvious constraints.

Cross-feature imports go through shared directories, never direct feature-to-feature.

All boundaries documented in AGENTS.md must have a corresponding lint rule enforcing them. If it's in the guidance but not in eslint, it's a suggestion, not a boundary.

## ServiceContext DI

Components use `useAppServices()` instead of importing `useChrome()` directly. This makes components testable in Storybook without Chrome.

Data layer hooks get ALL dependencies from `useAppServices()`, not direct imports of platform hooks.

## UI Components

- Use TableView from `@redhat-cloud-services/frontend-components` for tabular data. Not PatternFly's Table directly, not `@patternfly/react-data-view`.
- TableView always requires `useTableState` for pagination, filtering, sorting, and selection state.
- For PatternFly component usage, import paths, and patterns, defer to the PatternFly MCP tooling — don't hardcode PF-specific implementation details in repo guidance as they change across versions.
- Components use named exports only. Features (route/page containers) may additionally have a default export.

## Feature Detection

Components must not use raw feature flag primitives (`useFlag`, `useFlags`). Instead, create semantic feature detection hooks that encapsulate the flag name and detection mechanism. Components ask "is this feature available," not "what is the flag name."

Semantic hooks live in `src/capabilities/`. This is the only directory that may import from `@unleash/proxy-client-react`. Everything else consumes the semantic booleans exported from `src/capabilities/`.

ESLint's `no-restricted-imports` enforces the `useFlag` ban. The `src/capabilities/` directory is exempted from this ban since it is the detection logic layer.

## Navigation

- **Links**: Use `AppLink` (not `Link` from react-router-dom)
- **Programmatic**: Use `useAppNavigate` (not `useNavigate`)
- ESLint's `no-restricted-imports` enforces this.
