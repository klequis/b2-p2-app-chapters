# Test Database Isolation

## Problem
Previously, when running tests, the database operations were writing to the production database files in `src/db/data/`. This caused test data to persist and show up in the UI during development, which was not desirable.

## Solution
The database system now automatically detects the test environment and uses a separate test database location:

- **Production/Development**: `src/db/data/`
- **Testing**: `src/db/data.test/`

## How It Works

### Environment Detection
The `getStorageBasePath()` function in `src/db/index.ts` detects test environment through:
- `process.env.NODE_ENV === 'test'`
- `process.env.JEST_WORKER_ID !== undefined`  
- Command line arguments containing `jest` or `--testPathPattern`

### Automatic Test Database Setup
- Tests automatically create and use `src/db/data.test/` directory
- Test data is completely isolated from production data
- Test database is cleaned before each test run (optional)

### Files Modified
- `src/db/index.ts` - Added environment detection and dynamic storage path
- `src/__tests__/setup.ts` - Added test database cleanup (optional)
- `.gitignore` - Added `src/db/data.test/` to prevent test data commits

## Benefits
1. **Clean UI**: No test data appears in development UI
2. **Isolation**: Tests don't interfere with development data
3. **Reproducible**: Each test run starts with a clean database
4. **Automatic**: No manual configuration needed
5. **Safe**: Production data is never touched during testing

## Usage
Simply run tests as normal:
```bash
npm test
npm run test:watch
npm run test:coverage
```

The system automatically handles database isolation without any additional configuration.