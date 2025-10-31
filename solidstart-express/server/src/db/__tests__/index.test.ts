import { 
  getItems, 
  addItem, 
  updateItem, 
  deleteItem, 
  getNextId, 
  resetData, 
  resetIdCounter,
  DbEntity, 
  Collection 
} from '../index.js';

// Need access to storage to completely remove files
import { createStorage } from "unstorage";
import fsLiteDriver from "unstorage/drivers/fs-lite";

// Helper function to get test storage instance
function getTestStorage() {
  return createStorage({
    driver: fsLiteDriver({
      base: "src/db/data.test",
    }),
  });
}

/**
 * Test interface extending DbEntity for testing purposes
 */
interface TestUser extends DbEntity {
  name: string;
  age?: number;
  isadmin: boolean;
  isDefault: boolean;
}

/**
 * Database Module Tests
 * 
 * These tests verify the database functions work correctly, including:
 * - Collection validation via collectionExists
 * - CRUD operations
 * - Error handling
 * - Data persistence and retrieval
 */
describe('Database Module', () => {
  
  beforeEach(async () => {
    // Get test storage to clean up completely
    const testStorage = getTestStorage();
    
    // Remove all collection files to ensure clean state
    await testStorage.removeItem("users:data");
    await testStorage.removeItem("users:id");
    await testStorage.removeItem("cars:data");
    await testStorage.removeItem("cars:id");
  });

  describe('Collection Validation', () => {
    
    describe('collectionExists function behavior', () => {
      
      it('should not throw error when collection exists (has data)', async () => {
        // Setup: Create some test data so collection exists
        const testUsers: TestUser[] = [
          { id: 1, name: 'Test User', isadmin: false, isDefault: false }
        ];
        await resetData<TestUser>("users", testUsers);

        // Test: Should not throw when collection exists
        await expect(getItems<TestUser>("users")).resolves.toEqual(testUsers);
      });

      it('should throw unknownCollection error when collection does not exist', async () => {
        // Test: Should throw when trying to access non-existent collection (not in allowed list)
        await expect(getItems<TestUser>("nonexistent" as Collection)).rejects.toThrow(
          expect.objectContaining({
            message: expect.stringContaining('Storage error: Collection not found: nonexistent')
          })
        );
      });

      it('should throw error with correct error number (2) for unknown collection', async () => {
        await expect(getItems<TestUser>("nonexistent" as Collection)).rejects.toThrow(
          expect.objectContaining({
            message: expect.stringContaining('"errorNo":2')
          })
        );
      });
    });

    describe('getItems collection validation', () => {
      
      it('should validate collection exists before retrieving items', async () => {
        // Test: getItems should fail when collection type doesn't exist in allowed list
        await expect(getItems<TestUser>("nonexistent" as Collection)).rejects.toThrow(
          'Storage error: Collection not found: nonexistent'
        );
      });

      it('should return empty array when valid collection has no data', async () => {
        // Test: Should return empty array when collection is valid but has no data file
        const result = await getItems<TestUser>("users");
        expect(result).toEqual([]);
      });

      it('should return items when collection exists', async () => {
        // Setup: Create collection with data
        const testUsers: TestUser[] = [
          { id: 1, name: 'John', isadmin: false, isDefault: false },
          { id: 2, name: 'Jane', isadmin: true, isDefault: false }
        ];
        await resetData<TestUser>("users", testUsers);

        // Test: Should return the data
        const result = await getItems<TestUser>("users");
        expect(result).toEqual(testUsers);
      });
    });

    describe('addItem collection validation', () => {
      
      it('should validate collection exists before adding item', async () => {
        const newUser = { name: 'New User', isadmin: false, isDefault: false };
        
        // Test: addItem should fail when collection type doesn't exist in allowed list
        await expect(addItem<TestUser>("nonexistent" as Collection, newUser)).rejects.toThrow(
          'Storage error: Collection not found: nonexistent'
        );
      });

      it('should add item when collection exists', async () => {
        // Setup: Create empty collection
        await resetData<TestUser>("users", []);
        await resetIdCounter("users");
        
        const newUser = { name: 'New User', isadmin: false, isDefault: false };
        
        // Test: Should successfully add item
        const result = await addItem<TestUser>("users", newUser);
        expect(result).toMatchObject({
          id: expect.any(Number),
          name: 'New User',
          isadmin: false,
          isDefault: false
        });
      });
    });

    describe('updateItem collection validation', () => {
      
      it('should validate collection exists before updating item', async () => {
        const updateData = { id: 1, name: 'Updated User' };
        
        // Test: updateItem should fail when collection type doesn't exist in allowed list
        await expect(updateItem<TestUser>("nonexistent" as Collection, updateData)).rejects.toThrow(
          'Storage error: Collection not found: nonexistent'
        );
      });

      it('should update item when collection exists', async () => {
        // Setup: Create collection with data
        const testUsers: TestUser[] = [
          { id: 1, name: 'Original User', isadmin: false, isDefault: false }
        ];
        await resetData<TestUser>("users", testUsers);

        const updateData = { id: 1, name: 'Updated User' };
        
        // Test: Should successfully update item
        const result = await updateItem<TestUser>("users", updateData);
        expect(result).toMatchObject({
          id: 1,
          name: 'Updated User',
          isadmin: false,
          isDefault: false
        });
      });
    });

    describe('deleteItem collection validation', () => {
      
      it('should validate collection exists before deleting item', async () => {
        // Test: deleteItem should fail when collection type doesn't exist in allowed list
        await expect(deleteItem<TestUser>("nonexistent" as Collection, 1)).rejects.toThrow(
          'Storage error: Collection not found: nonexistent'
        );
      });

      it('should delete item when collection exists', async () => {
        // Setup: Create collection with data
        const testUsers: TestUser[] = [
          { id: 1, name: 'User to Delete', isadmin: false, isDefault: false }
        ];
        await resetData<TestUser>("users", testUsers);

        // Test: Should successfully delete item
        const result = await deleteItem<TestUser>("users", 1);
        expect(result).toBe(true);

        // Verify item was deleted
        const remainingUsers = await getItems<TestUser>("users");
        expect(remainingUsers).toHaveLength(0);
      });
    });
  });

  describe('Error Handling', () => {
    
    it('should preserve specific database errors through handleError', async () => {
      // Test that unknownCollection errors are preserved (not wrapped as unknown errors)
      await expect(getItems<TestUser>("nonexistent" as Collection)).rejects.toThrow(
        expect.objectContaining({
          message: expect.stringMatching(/Storage error: Collection not found/)
        })
      );
    });

    it('should include correct function name in error location', async () => {
      await expect(getItems<TestUser>("nonexistent" as Collection)).rejects.toThrow(
        expect.objectContaining({
          message: expect.stringContaining('collectionExists')
        })
      );
    });

    it('should include correct file location in error', async () => {
      await expect(getItems<TestUser>("nonexistent" as Collection)).rejects.toThrow(
        expect.objectContaining({
          message: expect.stringContaining('file: server/db/index.ts')
        })
      );
    });
  });

  describe('CRUD Operations (when collection exists)', () => {
    
    beforeEach(async () => {
      // Ensure collection exists for CRUD tests
      await resetData<TestUser>("users", []);
      await resetIdCounter("users");
      await resetIdCounter("cars");
    });

    describe('getItems', () => {
      
      it('should return empty array for empty collection', async () => {
        const result = await getItems<TestUser>("users");
        expect(result).toEqual([]);
      });

      it('should return all items from collection', async () => {
        const testUsers: TestUser[] = [
          { id: 1, name: 'User 1', isadmin: false, isDefault: false },
          { id: 2, name: 'User 2', isadmin: true, isDefault: false }
        ];
        await resetData<TestUser>("users", testUsers);

        const result = await getItems<TestUser>("users");
        expect(result).toEqual(testUsers);
      });
    });

    describe('addItem', () => {
      
      it('should add item with auto-generated ID', async () => {
        const newUser = { name: 'Test User', isadmin: false, isDefault: false };
        
        const result = await addItem<TestUser>("users", newUser);
        
        expect(result).toMatchObject({
          id: expect.any(Number),
          name: 'Test User',
          isadmin: false,
          isDefault: false
        });
        expect(result.id).toBeGreaterThan(0);
      });

      it('should increment ID for multiple items', async () => {
        const user1 = { name: 'User 1', isadmin: false, isDefault: false };
        const user2 = { name: 'User 2', isadmin: true, isDefault: false };

        const result1 = await addItem<TestUser>("users", user1);
        const result2 = await addItem<TestUser>("users", user2);

        expect(result2.id).toBe(result1.id + 1);
      });
    });

    describe('updateItem', () => {
      
      it('should update existing item', async () => {
        // Setup: Add an item first
        const user = await addItem<TestUser>("users", { 
          name: 'Original', 
          isadmin: false, 
          isDefault: false 
        });

        // Test: Update the item
        const updateData = { id: user.id, name: 'Updated', age: 25 };
        const result = await updateItem<TestUser>("users", updateData);

        expect(result).toMatchObject({
          id: user.id,
          name: 'Updated',
          age: 25,
          isadmin: false,
          isDefault: false
        });
      });

      it('should throw itemNotFound error for non-existent item', async () => {
        // Setup: Create empty collection so collection exists but item doesn't
        await resetData<TestUser>("users", []);
        
        const updateData = { id: 999, name: 'Non-existent' };
        
        await expect(updateItem<TestUser>("users", updateData)).rejects.toThrow(
          expect.objectContaining({
            message: expect.stringContaining('Storage error: Collection is empty: users')
          })
        );
      });

      it('should throw itemNotFound error when item does not exist in populated collection', async () => {
        // Setup: Create collection with some data so it's not empty
        const testUsers: TestUser[] = [
          { id: 1, name: 'Existing User', isadmin: false, isDefault: false }
        ];
        await resetData<TestUser>("users", testUsers);
        
        const updateData = { id: 999, name: 'Non-existent' };
        
        await expect(updateItem<TestUser>("users", updateData)).rejects.toThrow(
          expect.objectContaining({
            message: expect.stringContaining('Storage error: Item not found: 999')
          })
        );
      });
    });

    describe('deleteItem', () => {
      
      it('should delete existing item', async () => {
        // Setup: Add an item first
        const user = await addItem<TestUser>("users", { 
          name: 'To Delete', 
          isadmin: false, 
          isDefault: false 
        });

        // Test: Delete the item
        const result = await deleteItem<TestUser>("users", user.id);
        expect(result).toBe(true);

        // Verify deletion
        const users = await getItems<TestUser>("users");
        expect(users).not.toContainEqual(expect.objectContaining({ id: user.id }));
      });

      it('should return true even for non-existent item', async () => {
        const result = await deleteItem<TestUser>("users", 999);
        expect(result).toBe(true);
      });
    });
  });

  describe('getNextId', () => {
    
    it('should return 1 for first ID', async () => {
      const result = await getNextId("users", "id");
      expect(result).toBe(1);
    });

    it('should increment ID counter', async () => {
      const id1 = await getNextId("users", "id");
      const id2 = await getNextId("users", "id");
      const id3 = await getNextId("users", "id");

      expect(id1).toBe(1);
      expect(id2).toBe(2);
      expect(id3).toBe(3);
    });
  });

  describe('resetData', () => {
    
    it('should reset collection data', async () => {
      // Setup: Add some data
      await resetData<TestUser>("users", []); // Create collection first
      await resetIdCounter("users");
      await addItem<TestUser>("users", { name: 'User 1', isadmin: false, isDefault: false });
      await addItem<TestUser>("users", { name: 'User 2', isadmin: true, isDefault: false });

      // Test: Reset to new data
      const newData: TestUser[] = [
        { id: 10, name: 'Reset User', isadmin: false, isDefault: true }
      ];
      await resetData<TestUser>("users", newData);

      // Verify reset
      const result = await getItems<TestUser>("users");
      expect(result).toEqual(newData);
    });

    it('should reset to empty collection', async () => {
      // Setup: Add some data
      await resetData<TestUser>("users", []); // Create collection first
      await resetIdCounter("users");
      await addItem<TestUser>("users", { name: 'User', isadmin: false, isDefault: false });

      // Test: Reset to empty
      await resetData<TestUser>("users", []);

      // Verify reset
      const result = await getItems<TestUser>("users");
      expect(result).toEqual([]);
    });
  });
});