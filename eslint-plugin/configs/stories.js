/**
 * ESLint config for story files (*.stories.tsx).
 *
 * Exports both a full rules object and individual arrays for merging.
 */

const restrictedImportPaths = [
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
];

module.exports = {
  restrictedImportPaths,
  rules: {
    'experience-ui/enforce-story-patterns': 'error',
    'experience-ui/no-direct-user-type': 'error',
    'no-console': ['error', { allow: ['error'] }],
    'no-restricted-imports': ['error', { paths: restrictedImportPaths }],
  },
};
