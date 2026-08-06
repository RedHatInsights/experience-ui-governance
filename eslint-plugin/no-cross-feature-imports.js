/**
 * ESLint Rule: no-cross-feature-imports
 *
 * Errors when a file inside a feature island imports from a different feature.
 * Feature islands must be self-contained. Shared code goes in shared/.
 *
 * Detects: import { Foo } from '../../other-feature/...'
 *          import { Foo } from '../../../features/other-feature/...'
 *
 * The rule extracts the current file's feature name from its path
 * (the directory immediately after "features/") and flags imports
 * that resolve to a different feature directory.
 */

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Ban imports between feature islands — shared code belongs in shared/',
    },
    messages: {
      noCrossFeature:
        'Feature "{{from}}" cannot import from feature "{{to}}". Move shared code to a shared/ directory.',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename || context.getFilename();
    const featuresMatch = filename.match(/features\/([^/]+)\//);
    if (!featuresMatch) return {};
    const currentFeature = featuresMatch[1];

    return {
      ImportDeclaration(node) {
        const source = node.source.value;
        if (typeof source !== 'string') return;

        const importMatch = source.match(/features\/([^/]+)/);
        if (!importMatch) return;

        const importedFeature = importMatch[1];
        if (importedFeature !== currentFeature) {
          context.report({
            node,
            messageId: 'noCrossFeature',
            data: { from: currentFeature, to: importedFeature },
          });
        }
      },
    };
  },
};
