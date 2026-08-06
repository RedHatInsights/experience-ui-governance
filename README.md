# Experience UI Governance

Shared governance infrastructure for Experience UI team repos. One source of truth — no copy-pasting.

## What's here

| Directory | What it is | How repos consume it |
|-----------|-----------|---------------------|
| `eslint-plugin/` | Shared ESLint rules (enforce-story-patterns, require-use-table-state, no-direct-user-type) | `npm install github:RedHatInsights/experience-ui-governance` then `require('experience-ui-governance/eslint-plugin')` |
| `.github/workflows/` | Reusable CI workflows (Storybook build+test, Chromatic upload) | `uses: RedHatInsights/experience-ui-governance/.github/workflows/reusable-storybook.yml@main` |
| `templates/` | CodeRabbit config template | Copy to your repo as `.coderabbit.yml` and customize |

## ESLint plugin usage

```js
// eslint.config.js
const experienceUi = require('experience-ui-governance/eslint-plugin');

module.exports = defineConfig(
  // ...
  {
    files: ['src/**/*.ts', 'src/**/*.tsx'],
    plugins: { 'experience-ui': experienceUi },
    rules: {
      'experience-ui/require-use-table-state': 'error',
    },
  },
  {
    files: ['**/*.stories.@(ts|tsx)'],
    rules: {
      'experience-ui/enforce-story-patterns': 'error',
      'experience-ui/no-direct-user-type': 'error',
    },
  },
);
```

## Reusable workflow usage

```yaml
# .github/workflows/storybook.yml
name: Storybook
on:
  pull_request:
    branches: [master]

jobs:
  storybook:
    uses: RedHatInsights/experience-ui-governance/.github/workflows/reusable-storybook.yml@main
```

## Repos consuming this

- [insights-rbac-ui](https://github.com/RedHatInsights/insights-rbac-ui)
- [experience-ui-starter-app](https://github.com/RedHatInsights/experience-ui-starter-app)
- notifications-frontend (planned)
- platform-settings-ui (planned)
