# Experience UI Governance

Shared governance infrastructure for Experience UI team repos. One source of truth — no copy-pasting.

## What's here

| Directory | What it is | How repos consume it |
|-----------|-----------|---------------------|
| `standards/` | Team engineering standards (architecture, testing, data layer, mocking, code style, CI, E2E) | Repo's CLAUDE.md references `node_modules/experience-ui-governance/standards/index.md` |
| `eslint-plugin/` | Shared ESLint rules (enforce-story-patterns, require-use-table-state, no-direct-user-type) | `require('experience-ui-governance/eslint-plugin')` |
| `.github/workflows/` | Reusable CI workflows (Storybook build+test, Chromatic upload) | `uses: RedHatInsights/experience-ui-governance/.github/workflows/reusable-storybook.yml@main` |
| `templates/` | CodeRabbit config template | Copy to your repo as `.coderabbit.yml` and customize |

## Install

```bash
npm install --save-dev github:RedHatInsights/experience-ui-governance
```

## Standards usage

In your repo's CLAUDE.md or AGENTS.md:

```markdown
## Team Standards
Read `node_modules/experience-ui-governance/standards/index.md` for team-wide rules.
The following repo-specific rules extend those standards:
...
```

Standards are split by topic so repos can reference selectively. See [standards/index.md](standards/index.md) for the full list.

## ESLint plugin usage

```js
const experienceUi = require('experience-ui-governance/eslint-plugin');

module.exports = defineConfig(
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
jobs:
  storybook:
    uses: RedHatInsights/experience-ui-governance/.github/workflows/reusable-storybook.yml@main
```

## Repos consuming this

- [insights-rbac-ui](https://github.com/RedHatInsights/insights-rbac-ui)
- [experience-ui-starter-app](https://github.com/RedHatInsights/experience-ui-starter-app)
- notifications-frontend (planned)
- platform-settings-ui (planned)

## Relationship to hcc-repo-readiness

[hcc-repo-readiness](https://github.com/RedHatInsights/hcc-repo-readiness) evaluates repos against a scoring rubric. Its `standards/experience-ui.md` points here for the actual standards content — this repo is the source of truth, hcc-repo-readiness is the scorecard.
