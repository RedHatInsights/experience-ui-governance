/**
 * Recommended ESLint config for all src/ files.
 *
 * Exports both a full rules object and individual arrays that repos
 * can spread into their own no-restricted-imports when they need to
 * merge with repo-specific restrictions.
 */

const restrictedImportPaths = [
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
];

module.exports = {
  restrictedImportPaths,
  rules: {
    'experience-ui/require-use-table-state': 'error',
    'no-restricted-imports': ['error', { paths: restrictedImportPaths }],
  },
};
