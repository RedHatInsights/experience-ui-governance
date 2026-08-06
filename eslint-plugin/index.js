const enforceStoryPatterns = require('./enforce-story-patterns');
const requireUseTableState = require('./require-use-table-state');
const noDirectUserType = require('./no-direct-user-type');

module.exports = {
  rules: {
    'enforce-story-patterns': enforceStoryPatterns,
    'require-use-table-state': requireUseTableState,
    'no-direct-user-type': noDirectUserType,
  },
};
