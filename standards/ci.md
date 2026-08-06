# CI Requirements

- CI pipeline structure is shared via Konflux. What runs inside the pipeline is determined by the repo's npm scripts.
- The repo's scripts must cover: lint, build, unit tests, and Storybook interaction tests.
- Type correctness is ensured by the build step (`fec build` compiles TypeScript through webpack — type errors fail the build). A standalone `tsc --noEmit` is not required if the build already covers type checking.
- All checks must block merge on failure. No `continue-on-error` on quality gates.
- E2E tests (Playwright) are desirable but not gating on every PR due to cost. The Storybook layer compensates.
- Conventional commits (org standard).
