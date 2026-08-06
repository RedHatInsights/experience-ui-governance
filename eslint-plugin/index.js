const enforceStoryPatterns = require('./enforce-story-patterns');
const requireUseTableState = require('./require-use-table-state');
const noDirectUserType = require('./no-direct-user-type');
const noCrossFeatureImports = require('./no-cross-feature-imports');
const requireStoryPlayFunction = require('./require-story-play-function');
const noJestSnapshot = require('./no-jest-snapshot');

module.exports = {
  rules: {
    'enforce-story-patterns': enforceStoryPatterns,
    'require-use-table-state': requireUseTableState,
    'no-direct-user-type': noDirectUserType,
    'no-cross-feature-imports': noCrossFeatureImports,
    'require-story-play-function': requireStoryPlayFunction,
    'no-jest-snapshot': noJestSnapshot,
  },
  configs: {
    recommended: require('./configs/recommended'),
    stories: require('./configs/stories'),
    'data-layer': require('./configs/data-layer'),
  },
};
