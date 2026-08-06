/**
 * ESLint config for data layer files (**/data/queries/**\/*.ts).
 *
 * Enforces the DI contract: data layer hooks get ALL dependencies from
 * useAppServices(), never from direct platform hook imports. This ensures
 * data hooks work in browser, CLI, and Storybook environments.
 */
module.exports = {
  rules: {
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            name: '@redhat-cloud-services/frontend-components/useChrome',
            message:
              'Data layer hooks must not import Chrome directly. Use useAppServices() from ServiceContext instead.',
          },
          {
            name: '@redhat-cloud-services/frontend-components-utilities/RBACHook',
            message:
              'Data layer hooks must not import platform utilities directly. Use useAppServices() from ServiceContext instead.',
          },
          {
            name: '@unleash/proxy-client-react',
            message:
              'Data layer hooks must not import feature flag hooks directly. Use useAppServices() fields from ServiceContext instead.',
          },
        ],
        patterns: [
          {
            group: [
              '@redhat-cloud-services/frontend-components-notifications',
              '@redhat-cloud-services/frontend-components-notifications/*',
            ],
            message:
              'Data layer hooks must not import notification packages directly (pulls in PatternFly CSS, crashes CLI). Use useAppServices().notify from ServiceContext instead.',
          },
        ],
      },
    ],
  },
};
