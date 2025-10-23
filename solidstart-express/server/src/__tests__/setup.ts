/**
 * Test setup file that runs before all tests.
 * Configures the test environment and cleans the test database.
 */

import { createStorage } from "unstorage";
import fsLiteDriver from "unstorage/drivers/fs-lite";

/**
 * Cleans the test database before tests run to ensure a clean state.
 * This prevents test data from accumulating between test runs.
 */
async function cleanTestDatabase() {
  // Only run cleanup if we're in test environment
  const isTestEnvironment = process.env.NODE_ENV === 'test' || 
                           process.env.JEST_WORKER_ID !== undefined ||
                           process.argv.includes('--testPathPattern') ||
                           process.argv.includes('jest');
  
  if (!isTestEnvironment) {
    return;
  }

  const testStorage = createStorage({
    driver: fsLiteDriver({
      base: "src/db/data.test",
    }),
  });

  try {
    // Clear test users data
    await testStorage.setItem('users:data', []);
    await testStorage.setItem('users:id', 0);
    
    console.log('Test database cleaned successfully');
  } catch (error) {
    console.warn('Warning: Could not clean test database:', error);
    // Don't fail tests if cleanup fails
  }
}

// Set up Jest extended matchers
import 'jest-extended';

// Clean test database before tests run
beforeAll(async () => {
  await cleanTestDatabase();
});