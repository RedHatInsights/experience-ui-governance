# Code Style

## Exports

- Components use named exports only.
- Features (route/page containers) may additionally have a default export. Never default-only.

## Imports

- PatternFly: dynamic paths (`/dist/dynamic/`). Icons: absolute paths (`/dist/js/icons/`). Never global imports.
- No direct `useChrome()` — use `useAppServices()`.
- No direct `Link` or `useNavigate` from react-router-dom — use `AppLink` / `useAppNavigate`.

## File Naming

- **Components:** PascalCase (`RolesPage.tsx`)
- **Hooks:** camelCase with `use` prefix (`useRolesTable.ts`)
- **Queries:** camelCase (`roles.ts`)
- **Stories:** `ComponentName.stories.tsx`
- **Tests:** `component-name.test.tsx`

## Commits

Conventional commits (org standard).
