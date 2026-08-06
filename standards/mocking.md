# Mocking

## MSW at the Network Boundary

No mocking React components or hooks in tests. MSW intercepts at the network level.

## Handler Factories over Inline Handlers

Stories must not define MSW request handlers (`http.get`, `http.post`) inline. Import handler factories from `data/mocks/` instead.

Handler factories are typed against the same API types the real code uses. When API types change, mock type mismatches break the build.

**Factory pattern:**
```typescript
// Happy path — default data
handlers: [...rolesHandlers()]

// Happy path — custom data
handlers: [...rolesHandlers(customRoles, { onList: listSpy })]

// Empty state
handlers: [...groupsHandlers([])]

// Error state
handlers: [...groupsErrorHandlers(500)]
```

**Stateful stories (CRUD with test isolation):**
```typescript
import { createResettableCollection } from '../data/mocks/db';
import { createGroupsHandlers } from '../data/mocks/groups.handlers';

const groupsCollection = createResettableCollection(myGroups);
const handlers = createGroupsHandlers(groupsCollection, { onDelete: deleteSpy });

// In decorator: groupsCollection.reset();
```

## Seed Data

Seed data uses constants, not inline strings. Play functions reference seed constants, never hardcoded entity names.

## Mock Types

Handler factories must use types from `data/api/` (re-exports from client packages). Never define inline type shapes in handlers.
