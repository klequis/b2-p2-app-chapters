import { createStorage, StorageValue } from "unstorage";
import fsLiteDriver from "unstorage/drivers/fs-lite";
import { logFn } from "../utils/logFn";
import { log } from "../utils/log";

/**
 * Database Storage Module
 * 
 * This module provides CRUD operations for a file-based storage system using unstorage.
 * Collections are stored as files with the format: `{collection}:{item}`.
 * 
 * Supported collections: "users" (more can be added as needed)
 * Storage location: src/db/data/
 */

/**
 * Base interface that all database entities must implement.
 * Ensures all entities have an ID for database operations.
 */
export interface DbEntity {
  id: number;
}

/**
 * Supported collection types in the database.
 * Add new collections here as your application grows.
 */
export type Collection = "users" | "cars";



const errorLocation = (fnName: string) =>
  `file: server/db/index.ts, function: ${fnName}`;

const dbErrors = {
  itemNotFound: (fnName: string, detail: string) =>
    JSON.stringify({
      errorNo: 1,
      message: `Storage error: Item not found: ${detail}, ${errorLocation(fnName)}`,
    }),
  unknownCollection: (fnName: string, detail: string) =>
    JSON.stringify({
      errorNo: 2,
      message: `Storage error: Collection not found: ${detail}, ${errorLocation(fnName)}`,
    }),
  emptyCollection: (fnName: string, detail: string) =>
    JSON.stringify({
      errorNo: 3,
      message: `Storage error: Collection is empty: ${detail}, ${errorLocation(fnName)}`,
    }),
  invalidData: (fnName: string, detail: string) =>
    JSON.stringify({
      errorNo: 4,
      message: `Storage error: Invalid data: ${detail}, ${errorLocation(
        fnName
      )}`,
    }),
  unknownError: (fnName: string) =>
    JSON.stringify({
      errorNo: 5,
      message: `Storage error: unknown error, ${errorLocation(fnName)}`,
    }),
};

/**
 * Determines the appropriate storage base path based on the environment.
 * Uses a separate test database when running in test environment.
 * 
 * @returns {string} The base path for storage
 */
function getStorageBasePath(): string {
  // Check if we're running in test environment
  const isTestEnvironment = process.env.NODE_ENV === 'test' || 
                           process.env.JEST_WORKER_ID !== undefined ||
                           process.argv.includes('--testPathPattern') ||
                           process.argv.includes('jest');
  
  return isTestEnvironment ? "src/db/data.test" : "src/db/data";
}

const storage = createStorage({
  driver: fsLiteDriver({
    base: getStorageBasePath(),
  }),
});

/**
 * Helper function to handle errors properly, preserving specific database errors
 * while wrapping unknown errors.
 * 
 * @param e - The caught error
 * @param functionName - The name of the function where the error occurred
 * @throws {Error} Either the original database error or a wrapped unknown error
 */
function handleError(e: unknown, functionName: string): never {
  // If it's already a database error, re-throw it to preserve specificity
  if (e instanceof Error && e.message.includes('Storage error:')) {
    throw e;
  }
  // Otherwise, wrap it as an unknown error
  throw new Error(dbErrors.unknownError(functionName));
}

/**
 * Validates that a collection exists in the storage system.
 * This is an example of how specific validation could throw specific errors
 * that would be preserved by the handleError function.
 * 
 * @param collectionName - The collection to validate
 * @throws {Error} unknownCollection error if collection doesn't exist
 */
function collectionExists(collectionName: string) {
  const collections = ["users", "cars"]
  if (!collections.includes(collectionName)) {
    throw new Error(dbErrors.unknownCollection("collectionExists", collectionName));
  }
}

/**
 * Retrieves items from a collection in the storage system.
 * 
 * @template T - The type of entities in the collection (must extend DbEntity)
 * @param collection - The collection name ("users")
 * @returns Promise<T[]> - Array of typed objects from the collection (empty array if none exist)
 * 
 * @example
 * ```typescript
 * interface User extends DbEntity {
 *   name: string;
 *   age?: number;
 *   isadmin: boolean;
 *   isdefault: boolean;
 * }
 * 
 * const users = await getItems<User>("users");
 * // Returns: [{ id: 1, name: "John", age: 25, isadmin: false, isdefault: false }, { id: 2, name: "Jane", age: 30, isadmin: true, isdefault: false }] or []
 * ```
 * 
 * @throws {Error} Unknown error if storage operation fails
 */
export async function getItems<T extends DbEntity>(
  collection: Collection
): Promise<T[]> {
  "use server";
  try {
    //* If a data file doesn't exist it isn't an error
    //* 
    collectionExists(collection);
    const r = (await storage.getItem(`${collection}:data`)) as T[] | null;
    return r ?? [];
  } catch (e) {
    handleError(e, "getItems");
  }
}



/**
 * Adds a new item to a collection with an auto-generated ID.
 * 
 * @template T - The type of entity to create (must extend DbEntity)
 * @param collection - The collection to add to ("users")
 * @param data - Object containing the item data (any properties except id, which is auto-generated)
 * @returns Promise<T> - The created item with generated id
 * 
 * @example
 * ```typescript
 * interface User extends DbEntity {
 *   name: string;
 *   age?: number;
 *   isadmin: boolean;
 *   isdefault: boolean;
 * }
 * 
 * const newUser = await addItem<User>("users", { 
 *   name: "John Doe", 
 *   age: 25,
 *   isadmin: false,
 *   isdefault: false
 * });
 * // Returns: { id: 3, name: "John Doe", age: 25, isadmin: false, isdefault: false }
 * ```
 * 
 * @throws {Error} Unknown error if storage operation fails
 */
export async function addItem<T extends DbEntity>(
  collection: Collection,
  data: Omit<T, 'id'>
): Promise<T> {
  "use server";
  
  try {
    collectionExists(collection);
    const a = await getItems<T>(collection);
    const id = await getNextId(collection, "id");
    const newItem = { id, ...data } as T;
    const newItems = a ? [...a, newItem] : [newItem];
    await storage.setItem(`${collection}:data`, newItems);
    return newItem;
  } catch (e) {
    handleError(e, "addItem");
  }
}

/**
 * Updates an existing item in a collection by its ID.
 * 
 * @template T - The type of entities in the collection (must extend DbEntity)
 * @param collection - The collection containing the item ("users")  
 * @param data - Partial data object containing id and fields to update
 * @returns Promise<T> - The complete updated item
 * 
 * @example
 * ```typescript
 * interface User extends DbEntity {
 *   name: string;
 *   age?: number;
 *   isadmin: boolean;
 *   isdefault: boolean;
 * }
 * 
 * const updatedUser = await updateItem<User>("users", { 
 *   id: 2,
 *   name: "Jane Smith", 
 *   age: 28,
 *   isadmin: true,
 *   isdefault: false
 * });
 * // Returns: { id: 2, name: "Jane Smith", age: 28, isadmin: true, isdefault: false, ...otherFields }
 * ```
 * 
 * @throws {Error} Collection empty error if collection doesn't exist
 * @throws {Error} Item not found error if ID doesn't exist  
 * @throws {Error} Unknown error if storage operation fails
 */
export async function updateItem<T extends DbEntity>(
  collection: Collection,
  data: Partial<T> & { id: number }
): Promise<T> {
  "use server";
  try {
    collectionExists(collection);
    const { id } = data;
    // get all items
    const allItems = await getItems<T>(collection);
    if (allItems.length === 0) {
      throw new Error(dbErrors.emptyCollection("updateItem", collection));
    }
    // find item index
    const index = allItems.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new Error(dbErrors.itemNotFound("updateItem", id.toString()));
    }
    // create updated item
    const updatedItem = { ...allItems[index], ...data } as T;
    allItems[index] = updatedItem;
    await storage.setItem(`${collection}:data`, allItems);
    return updatedItem;
  } catch (e) {
    
    handleError(e, "updateItem");
  }
}

/**
 * Deletes an item from a collection by its ID.
 * 
 * @template T - The type of entities in the collection (must extend DbEntity)
 * @param collection - The collection to delete from ("users")
 * @param id - The ID of the item to delete
 * @returns Promise<boolean> - Always returns true if operation completes
 * 
 * @example
 * ```typescript
 * interface User extends DbEntity {
 *   name: string;
 *   age?: number;
 *   isadmin: boolean;
 *   isdefault: boolean;
 * }
 * 
 * const deleted = await deleteItem<User>("users", 5);
 * // Returns: true (whether item existed or not)
 * ```
 * 
 * @throws {Error} Collection empty error if collection doesn't exist or is empty
 */
export async function deleteItem<T extends DbEntity>(
  collection: Collection,
  id: number
): Promise<boolean> {
  "use server";
  try {
    collectionExists(collection);
    const a = await getItems<T>(collection);
    const newItems = a.filter((item) => item.id !== id);
    await storage.setItem(`${collection}:data`, newItems);
    return true;
  } catch (e) {
    handleError(e, "deleteItem");
  }
}

/**
 * Generates and returns the next available ID for a collection.
 * Automatically increments the counter and stores the new value.
 * 
 * @param collection - The collection name to generate ID for ("users")
 * @param item - The item type (typically "id" for ID counters)
 * @returns Promise<number> - The next available ID (starts at 1)
 * 
 * @example
 * ```typescript
 * const nextId = await getNextId("users", "id");
 * // Returns: 4 (if last ID was 3)
 * ```
 * 
 * @throws {Error} Unknown error if storage operation fails
 */
export async function getNextId(collection: Collection, item: string): Promise<number> {
  "use server";
  try {
    logFn("db/index", "getNextId");
    const r = (await storage.getItem(`${collection}:${item}`)) as number | null;
    const newId = r ? r + 1 : 1;
    log("green", "getNextId newId:", newId);
    await storage.setItem(`${collection}:${item}`, newId);
    return newId;
  } catch (e) {
    handleError(e, "getNextId");
  }
}


/**
 * Resets/replaces all data in a collection with new data.
 * 
 * @template T - The type of entities in the collection (must extend DbEntity)
 * @param collection - The collection to reset ("users")
 * @param data - New data to replace existing collection data (T[] for collections, number for counters)
 * @returns Promise<void>
 * 
 * @example
 * ```typescript
 * interface User extends DbEntity {
 *   name: string;
 *   age?: number;
 *   isadmin: boolean;
 *   isdefault: boolean;
 * }
 * 
 * // Reset users collection
 * await resetData<User>("users", [{ id: 1, name: "Admin", age: 30, isadmin: true, isdefault: false }]);
 * ```
 * 
 * @throws {Error} If storage operation fails
 */
export async function resetData<T extends DbEntity>(
  collection: Collection,
  data: T[] | number
): Promise<void> {
  "use server";
  logFn("db/index", "CCCCCCCCCCCCCCCCCCCCCresetData");
  try {
    await storage.setItem(`${collection}:data`, data);
    // await storage.setItem(`${collection}:data`, data || "");
  } catch (e) {
    handleError(e, "resetData");
  }
}

/**
 * Resets the ID counter for a collection to 0.
 * Useful for testing to ensure predictable ID generation.
 * 
 * @param collection - The collection to reset the ID counter for
 * @returns Promise<void>
 */
export async function resetIdCounter(collection: Collection): Promise<void> {
  "use server";
  try {
    await storage.setItem(`${collection}:id`, 0);
  } catch (e) {
    handleError(e, "resetIdCounter");
  }
}