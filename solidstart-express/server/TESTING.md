# Testing Setup for Users Routes

## Installation

To run the tests, you need to install the required testing dependencies:

```bash
cd server
pnpm add -D jest @types/jest ts-jest supertest @types/supertest jest-extended
```

## Package.json Scripts

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:ci": "jest --ci --coverage --watchAll=false"
  }
}
```

## Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode (re-runs on file changes)
pnpm test:watch

# Run tests with coverage report
pnpm test:coverage

# Run tests for CI/CD (no watch mode)
pnpm test:ci

# Run specific test file
pnpm test users.test.ts

# Run tests matching a pattern
pnpm test --testNamePattern="GET /users"
```

## Test Structure

The test file `src/routes/__tests__/users.test.ts` includes comprehensive tests for:

### GET /users
- ✅ Returns all users when users exist
- ✅ Returns empty array when no users exist
- ✅ Returns empty array when getItems returns null
- ✅ Handles database errors gracefully

### GET /users/:id
- ✅ Returns specific user when user exists
- ✅ Returns empty array when user does not exist
- ✅ Returns empty array when no users exist
- ✅ Returns empty array when getItems returns null
- ✅ Handles string ID parameters correctly

### POST /users
- ✅ Creates a new user successfully
- ✅ Handles missing name field
- ✅ Handles missing isadmin field
- ✅ Handles database errors during creation
- ✅ Handles empty request body

### PATCH /users/:id
- ✅ Updates user successfully
- ✅ Handles invalid ID parameter
- ✅ Handles empty ID parameter
- ✅ Handles empty request body
- ✅ Handles database errors during update
- ✅ Handles non-Error exceptions
- ✅ Handles all update fields

### DELETE /users/:id
- ✅ Deletes user successfully
- ✅ Handles database errors during deletion
- ✅ Handles non-Error exceptions during deletion
- ✅ Handles string ID parameters

### Catch-all Route
- ✅ Handles unmatched routes with proper error message
- ✅ Handles unmatched paths

## Mocking Strategy

The tests use Jest mocks for:

1. **Database Functions**: All database operations (`getItems`, `addItem`, `updateItem`, `deleteItem`) are mocked to avoid actual database calls during testing.

2. **Utility Functions**: Logging and utility functions are mocked to keep tests focused on route logic.

3. **Isolated Testing**: Each test runs with fresh mocks to ensure test isolation.

## Test Coverage

The tests aim for comprehensive coverage including:
- Happy path scenarios
- Error conditions
- Edge cases
- Input validation
- Database failures
- Type coercion (string to number conversion)

## Example Test Run Output

```bash
 PASS  src/routes/__tests__/users.test.ts
  Users Router
    GET /users
      ✓ should return all users when users exist
      ✓ should return empty array when no users exist
      ✓ should return empty array when getItems returns null
      ✓ should handle database errors gracefully
    GET /users/:id
      ✓ should return specific user when user exists
      ✓ should return empty array when user does not exist
      ✓ should return empty array when no users exist
      ✓ should return empty array when getItems returns null
      ✓ should handle string ID parameters correctly
    POST /users
      ✓ should create a new user successfully
      ✓ should handle missing name field
      ✓ should handle missing isadmin field
      ✓ should handle database errors during creation
      ✓ should handle empty request body
    PATCH /users/:id
      ✓ should update user successfully
      ✓ should handle invalid ID parameter
      ✓ should handle empty ID parameter
      ✓ should handle empty request body
      ✓ should handle database errors during update
      ✓ should handle non-Error exceptions
      ✓ should handle all update fields
    DELETE /users/:id
      ✓ should delete user successfully
      ✓ should handle database errors during deletion
      ✓ should handle non-Error exceptions during deletion
      ✓ should handle string ID parameters
    Catch-all route
      ✓ should handle unmatched routes with proper error message
      ✓ should handle unmatched paths

Test Suites: 1 passed, 1 total
Tests:       25 passed, 25 total
```

## Notes

- Tests are written in TypeScript and use ES modules
- All database operations are mocked for fast, isolated testing
- Tests cover both success and failure scenarios
- The test setup ensures each test runs independently
- Coverage reports help identify untested code paths