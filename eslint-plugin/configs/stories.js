/**
 * ESLint config for story files (*.stories.tsx).
 *
 * Enforces:
 * - No canvasElement.querySelector (use within() + role queries)
 * - No getBy* inside waitFor (use queryBy* + expect, or findBy* outside)
 * - No direct user.type() (use clearAndType helper)
 * - No inline MSW handlers (use handler factories from data/mocks/)
 * - No console.log/warn (triggers failOnConsole, creates CI flakes)
 * - Stories must have play functions with assertions
 */
module.exports = {
  rules: {
    'experience-ui/enforce-story-patterns': 'error',
    'experience-ui/no-direct-user-type': 'error',
    'experience-ui/require-story-play-function': 'error',
    'no-console': ['error', { allow: ['error'] }],
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            name: 'msw',
            importNames: ['http'],
            message:
              'Do not define inline MSW handlers in stories. Import handler factories from data/mocks/ instead. Handler factories are typed against API types — inline handlers drift.',
          },
          {
            name: 'msw',
            importNames: ['delay'],
            message:
              'Do not import delay from msw in stories. Use findBy* queries or waitFor with assertions to wait for async content.',
          },
        ],
      },
    ],
  },
};
