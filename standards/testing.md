# Testing

## Strategy

- **Cypress is deprecated.** Use Storybook for component testing and Playwright for E2E. Existing Cypress tests are legacy — do not count them as passing behavioral verification or E2E maturity. Do not write new Cypress tests.
- **Jest snapshots are banned.** HTML snapshots committed to the repo prove nothing — they pass until someone updates them, and nobody reviews the diff. Replace with Storybook interaction tests that verify actual behavior. Existing snapshot tests are technical debt, not coverage.

## Jest

Jest for non-React code. Utility functions, pure logic, data transformations — anything that doesn't touch React gets a Jest unit test.

## Storybook

Storybook for component correctness. Each component has a `.stories.tsx` file that tests its behavior through interaction tests (play functions) with MSW handlers. This is the first-class test artifact for React code.

User journey stories for integration. Cross-component flows are tested through user journey stories that exercise the app as a user would — no context injection, no mocking internals, only MSW handlers at the network boundary.

## Interaction Helpers

Play functions must use shared interaction helpers — no inlining modal waits, drawer scoping, tab switching, row selection.

Banned in play functions:
- `document.querySelector` / `document.getElementById`
- `canvasElement.querySelector` / `canvasElement.querySelectorAll`
- `delay()` (except the initial MSW settle)
- `dispatchEvent(new MouseEvent(...))` / raw `.click()`
- `getBy*` / `getAllBy*` inside `waitFor` (throws before retry — use `queryBy*` + `expect` inside `waitFor`, or `findBy*` outside it)

## Storybook Imports

```typescript
import { userEvent, within, expect, fn, waitFor } from 'storybook/test';
```

No `@` prefix. This is the canonical import path.

## Play Function Steps

User-journey play functions must use `step` for every logical phase. Wrap each phase in `await step('Label', async () => { ... })`. This creates closure boundaries that prevent stale DOM references from leaking between phases.
