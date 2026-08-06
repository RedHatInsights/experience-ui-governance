# Experience UI Team Standards

Engineering standards for Experience UI team repos. These are the team's expectations — what we require regardless of what the starter app template ships with.

Each repo's CLAUDE.md or AGENTS.md should reference this index. Repos extend these standards with repo-specific rules; they don't replace them.

## Standards

| File | Covers |
|------|--------|
| [architecture.md](architecture.md) | Feature islands, ServiceContext DI, navigation, boundary enforcement |
| [data-layer.md](data-layer.md) | TanStack Query, API clients, query key factories, DI contract |
| [testing.md](testing.md) | Storybook-first testing, Jest, Playwright, interaction helpers |
| [mocking.md](mocking.md) | MSW handler factories, seed data, stateful stories, type safety |
| [code-style.md](code-style.md) | Exports, imports, naming, PatternFly, conventional commits |
| [ci.md](ci.md) | CI pipeline requirements, quality gates |
| [e2e.md](e2e.md) | Playwright spec structure, seed maps, prefix isolation, personas |

## How repos consume these

In your repo's CLAUDE.md:

```markdown
## Team Standards
Read `node_modules/experience-ui-governance/standards/index.md` for team-wide rules.
The following repo-specific rules extend those standards:
...
```

Install: `npm install --save-dev github:RedHatInsights/experience-ui-governance`
