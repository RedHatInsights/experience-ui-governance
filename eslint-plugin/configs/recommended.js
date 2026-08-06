/**
 * Recommended ESLint config for all src/**\/*.ts(x) files.
 *
 * Enforces team-standard import restrictions:
 * - No direct useChrome() — use useAppServices() via ServiceContext
 * - No direct useFlag() — use semantic feature detection hooks
 * - No direct Link/useNavigate — use AppLink/useAppNavigate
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
            name: '@unleash/proxy-client-react',
            importNames: ['useFlag', 'useFlags', 'useFlagsStatus'],
            message:
              'Do not use raw feature flag primitives. Create a semantic feature detection hook in src/capabilities/ (e.g. useFedRAMPMode, useWorkspacesFlag). Only src/capabilities/ may import from @unleash/proxy-client-react.',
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
