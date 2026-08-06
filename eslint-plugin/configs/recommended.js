/**
 * Recommended ESLint config for all src/**\/*.ts(x) files.
 *
 * Enforces team-standard import restrictions:
 * - No direct useChrome() — use useAppServices() via ServiceContext
 * - No direct Link/useNavigate — use AppLink/useAppNavigate
 * - No jest snapshots
 */
module.exports = {
  rules: {
    'experience-ui/require-use-table-state': 'error',
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            name: '@redhat-cloud-services/frontend-components/useChrome',
            message:
              'Do not import useChrome directly. Use useAppServices() from ServiceContext instead. Only platform wrapper hooks (usePlatformAuth, usePlatformEnvironment, etc.) may import useChrome.',
          },
          {
            name: 'react-router-dom',
            importNames: ['Link', 'useNavigate'],
            message:
              'Use AppLink for links and useAppNavigate for programmatic navigation. Direct react-router-dom navigation bypasses Chrome basename handling.',
          },
        ],
      },
    ],
  },
};
