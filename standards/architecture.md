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

Semantic hooks live in:
- `src/shared/hooks/` — for capabilities used across the app (e.g. `useFedRAMPMode`, `useWorkspacesFlag`)
- `src/{version}/hooks/` — for capabilities scoped to one version of the app

The hook is the only file that imports from `@unleash/proxy-client-react`. Everything else consumes the semantic boolean. App shell files (`Iam.tsx`) and routing files may suppress the lint ban with `eslint-disable` and a reason — these are the legitimate exception where flag gating happens at the routing level.

ESLint's `no-restricted-imports` enforces this.

## Navigation

- **Links**: Use `AppLink` (not `Link` from react-router-dom)
- **Programmatic**: Use `useAppNavigate` (not `useNavigate`)
- ESLint's `no-restricted-imports` enforces this.
