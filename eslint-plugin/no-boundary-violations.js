/**
 * ESLint Rule: no-boundary-violations
 *
 * Enforces architectural boundaries between feature islands and shared code.
 *
 * Two invariants:
 *   1. Feature islands (src/features/X) cannot import from other islands (src/features/Y)
 *   2. Shared code (src/shared) cannot import from any feature island (src/features/*)
 *
 * Only checks imports that reference the project's own source tree (relative
 * paths or paths containing "features/" or "shared/"). External packages are
 * never flagged.
 */

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Enforce architectural boundaries between feature islands and shared code',
    },
    messages: {
      crossFeature:
        'Feature "{{from}}" cannot import from feature "{{to}}". Move shared code to src/shared/.',
      sharedImportsFeature:
        'Shared code cannot import from feature "{{feature}}". Shared must not depend on feature islands.',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename || context.getFilename();
    const normalizedPath = filename.replace(/\\/g, '/');

    const featureMatch = normalizedPath.match(/\/features\/([^/]+)\//);
    const isShared = /\/shared\//.test(normalizedPath);

    if (!featureMatch && !isShared) return {};

    return {
      ImportDeclaration(node) {
        const source = node.source.value;
        if (typeof source !== 'string') return;

        const importedFeatureMatch = source.match(/features\/([^/]+)/);
        if (!importedFeatureMatch) return;

        const importedFeature = importedFeatureMatch[1];

        if (isShared) {
          context.report({
            node,
            messageId: 'sharedImportsFeature',
            data: { feature: importedFeature },
          });
          return;
        }

        if (featureMatch && importedFeature !== featureMatch[1]) {
          context.report({
            node,
            messageId: 'crossFeature',
            data: { from: featureMatch[1], to: importedFeature },
          });
        }
      },
    };
  },
};
