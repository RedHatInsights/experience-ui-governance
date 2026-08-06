# E2E Testing

## Spec File Docblocks

Every `.spec.ts` file starts with a structured docblock that describes: what the file tests, a decision tree (add here if / don't add here if), the capabilities and personas tested, and data prerequisites (auth, seed data, utilities).

## Seed Map Pattern

Never hardcode UUIDs or entity names in test files. Seed data dynamically, export a name-to-UUID mapping, reference it in tests.

## Prefix-Based Isolation

Every test run uses a unique prefix for its seeded data, enabling parallel CI runs without conflicts or shared state pollution.

## Seed/Test/Cleanup Lifecycle

Automated via npm scripts. No manual setup, no leftover data after runs.

## Multi-Persona Testing

Test the same flows under different permission levels (at minimum: admin and non-admin). Permission-denied paths are as important as happy paths.

## No Magic Strings

Test code references seed constants and seed map entries. If a test has an inline UUID or entity name, it's wrong.

## Progressive Confidence

Build and verify in Storybook first (fast, deterministic), then graduate critical journeys to Playwright (full-stack against staging).
