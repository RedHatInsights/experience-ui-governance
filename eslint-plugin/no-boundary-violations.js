/**
 * ESLint Rule: no-boundary-violations
 *
 * Enforces architectural boundaries between feature islands and shared code.
 *
 * Two invariants:
 *   1. Feature islands (src/features/X) cannot import from other islands (src/features/Y)
 *   2. Shared code (src/shared) cannot import from any feature island (src/features/*)
 *
 * Resolves relative imports against the file's directory so that
 * `../../other-feature/Foo` is correctly detected as a cross-feature import
 * even though the import string doesn't contain "features/".
 */

const path = require('node:path');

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

    function resolveFeature(source) {
      if (source.startsWith('.')) {
        const dir = path.dirname(filename);
        const resolved = path.resolve(dir, source).replace(/\\/g, '/');
        const match = resolved.match(/\/features\/([^/]+)/);
        return match ? match[1] : null;
      }
      const match = source.match(/features\/([^/]+)/);
      return match ? match[1] : null;
    }

    return {
      ImportDeclaration(node) {
        const source = node.source.value;
        if (typeof source !== 'string') return;
        if (!source.startsWith('.') && !source.includes('features/')) return;

        const importedFeature = resolveFeature(source);
        if (!importedFeature) return;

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
