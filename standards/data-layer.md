# Data Layer

## TanStack Query

Use TanStack Query (React Query) for server state. No `useEffect` + `useState` for API calls. No Redux for server state.

Query hooks live in `data/queries/` directories, organized by API domain.

## Query Key Factories

Query keys use the hierarchical factory pattern — centralized key factories per domain (e.g., `rolesKeys.all`, `rolesKeys.list(params)`, `rolesKeys.detail(id)`). No inline query keys. Factories use `as const` for type inference and hierarchical spreading for invalidation.

## API Client Isolation

API clients are implementation details. Only `data/api/` files may import from `@redhat-cloud-services/*-client` packages. Everyone else imports types through data layer re-exports.

## DI Contract

Data layer hooks (`data/queries/*.ts`) get ALL dependencies from `useAppServices()`. Never import platform hooks (`usePlatformAuth`, `usePlatformEnvironment`, `useIdentity`, `useChrome`), feature flag hooks (`useFlag`), or notification packages (`useAddNotification`) in data layer files. These are wired at the `ServiceProvider` level per environment (browser, CLI, Storybook).
