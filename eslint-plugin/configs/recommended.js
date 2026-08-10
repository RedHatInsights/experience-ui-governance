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
  {
    name: '@patternfly/react-core',
    message:
      'Do not use global PatternFly imports. Use dynamic sub-paths: import { Alert } from "@patternfly/react-core/dist/dynamic/components/Alert".',
  },
  {
    name: '@patternfly/react-table',
    message:
      'Do not use global PatternFly imports. Use dynamic sub-paths: import { Table } from "@patternfly/react-table/dist/dynamic/components/Table".',
  },
  {
    name: '@patternfly/react-icons',
    message:
      'Do not use global PatternFly icon imports. Use absolute paths: import CheckIcon from "@patternfly/react-icons/dist/js/icons/check-icon".',
  },
  {
    name: '@patternfly/react-component-groups',
    message:
      'Do not use global PatternFly imports. Use dynamic sub-paths: import PageHeader from "@patternfly/react-component-groups/dist/dynamic/PageHeader".',
  },
];

module.exports = {
  restrictedImportPaths,
  rules: {
    'experience-ui/require-use-table-state': 'error',
    'no-console': ['error', { allow: ['error'] }],
    'no-restricted-imports': ['error', { paths: restrictedImportPaths }],
  },
};
