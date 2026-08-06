const enforceStoryPatterns = require('./enforce-story-patterns');
const requireUseTableState = require('./require-use-table-state');
const noDirectUserType = require('./no-direct-user-type');
const noBoundaryViolations = require('./no-boundary-violations');
const noJestSnapshot = require('./no-jest-snapshot');

module.exports = {
  rules: {
    'enforce-story-patterns': enforceStoryPatterns,
    'require-use-table-state': requireUseTableState,
    'no-direct-user-type': noDirectUserType,
    'no-boundary-violations': noBoundaryViolations,
    'no-jest-snapshot': noJestSnapshot,
  },
  configs: {
    recommended: require('./configs/recommended'),
    stories: require('./configs/stories'),
    'data-layer': require('./configs/data-layer'),
  },
};
