/**
 * ESLint Rule: require-story-play-function
 *
 * Errors when a story file has no play function in any exported story.
 * A story without a play function is invisible to test-storybook — it
 * renders but verifies nothing. Render-only stories are not tests.
 *
 * Also catches play functions without expect/assert calls (empty plays
 * that technically satisfy "has a play function" but test nothing).
 */

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require at least one story with a play function containing assertions',
    },
    messages: {
      noPlayFunction:
        'This story file has no play functions. Stories without play functions are invisible to test-storybook. Add interaction tests.',
      playWithoutAssertions:
        'Play function has no expect() or assert calls. A play function that doesn\'t assert anything is not a test.',
    },
    schema: [],
  },
  create(context) {
    let hasPlayFunction = false;
    const playsWithoutExpect = [];

    return {
      'Property[key.name="play"]'(node) {
        hasPlayFunction = true;

        const source = context.sourceCode.getText(node.value);
        if (!source.includes('expect') && !source.includes('assert')) {
          playsWithoutExpect.push(node);
        }
      },
      'Program:exit'(node) {
        if (!hasPlayFunction) {
          context.report({
            node,
            messageId: 'noPlayFunction',
          });
        }
        for (const playNode of playsWithoutExpect) {
          context.report({
            node: playNode,
            messageId: 'playWithoutAssertions',
          });
        }
      },
    };
  },
};
