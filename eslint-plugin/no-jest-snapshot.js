/**
 * ESLint Rule: no-jest-snapshot
 *
 * Bans toMatchSnapshot() and toMatchInlineSnapshot() in test files.
 *
 * Jest snapshots prove nothing — they pass until someone runs --updateSnapshot,
 * and nobody reviews the diff. Replace with Storybook interaction tests that
 * verify actual behavior, or explicit assertions.
 */

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Ban Jest snapshot tests — use behavioral assertions or Storybook interaction tests instead',
    },
    messages: {
      noSnapshot:
        '{{method}}() is banned. Snapshot tests prove nothing — they pass until someone updates them. Write behavioral assertions or Storybook interaction tests instead.',
    },
    schema: [],
  },
  create(context) {
    return {
      'CallExpression[callee.property.name="toMatchSnapshot"]'(node) {
        context.report({
          node,
          messageId: 'noSnapshot',
          data: { method: 'toMatchSnapshot' },
        });
      },
      'CallExpression[callee.property.name="toMatchInlineSnapshot"]'(node) {
        context.report({
          node,
          messageId: 'noSnapshot',
          data: { method: 'toMatchInlineSnapshot' },
        });
      },
    };
  },
};
