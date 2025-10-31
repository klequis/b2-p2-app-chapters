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
 * Supported collections: "users"
 * Storage location: src/db/data/
 */

/**
 * Supported collection types in the database.
 * - "users": Collection for user data objects
 */
type Collection = "users";

/**
 * Database error codes for different types of storage failures.
 * Used internally for consistent error handling across database operations.
 */
export enum DBErrorCode {
  ITEM_NOT_FOUND = "ITEM_NOT_FOUND", // done
  COLLECTION_NOT_FOUND = "COLLECTION_NOT_FOUND", // done
  COLLECTION_EMPTY = "COLLECTION_EMPTY", // done
  INVALID_DATA = "INVALID_DATA",
  UNKNOWN_ERROR = "UNKNOWN_ERROR",
}

const errorLocation = (fnName: string) =>
  `file: server/db/index.ts, function: ${fnName}`;

const dbErrors = {
  itemNotFound: (fnName: string, detail: string) =>
    JSON.stringify({
      errorNo: 1,
      message: `Storage error: Item not found: ${detail}`,
    }),
  unknownCollection: (fnName: string, detail: string) =>
    JSON.stringify({
      errorNo: 2,
      message: `Storage error: Collection not found: ${detail}`,
    }),
  emptyCollection: (fnName: string, detail: string) =>
    JSON.stringify({
      errorNo: 3,
      message: `Storage error: Collection is empty: ${detail}`,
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

const storage = createStorage({
  driver: fsLiteDriver({
    base: "src/db/data",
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
 * @param collection - The collection to validate
 * @throws {Error} unknownCollection error if collection doesn't exist
 */
async function validateCollectionExists(collection: Collection): Promise<void> {
  // Example validation logic - in real implementation you might check
  // if the collection exists in storage
  const exists = await storage.hasItem(`${collection}:data`);
  if (!exists) {
    throw new Error(dbErrors.unknownCollection("validateCollectionExists", collection));
  }
}

/**
 * Retrieves items from a collection in the storage system.
 * 
 * @param collection - The collection name ("users")
 * @returns Promise<object[]> - Array of objects from the collection (empty array if none exist)
 * 
 * @example
 * ```typescript
 * const users = await getItems("users");
 * // Returns: [{ id: 1, name: "John" }, { id: 2, name: "Jane" }] or []
 * ```
 * 
 * @throws {Error} Unknown error if storage operation fails
 */
export async function getItems(
  collection: Collection
): Promise<object[]> {
  "use server";
  try {
    const r = (await storage.getItem(`${collection}:data`)) as
      | object[]
      | null;
    return r ?? [];
  } catch (e) {
    handleError(e, "getItems");
  }
}

/**
 * Resets/replaces all data in a collection with new data.
 * 
 * @param collection - The collection to reset ("users")
 * @param data - New data to replace existing collection data (object[] for collections, number for counters)
 * @returns Promise<void>
 * 
 * @example
 * ```typescript
 * // Reset users collection
 * await resetData("users", [{ id: 1, name: "Admin" }]);
 * ```
 * 
 * @throws {Error} If storage operation fails
 */
export async function resetData(
  collection: Collection,
  data: object[] | number
): Promise<void> {
  "use server";
  try {
    await storage.setItem(`${collection}:data`, data || "");
  } catch (e) {
    handleError(e, "resetData");
  }
}

/**
 * Adds a new item to a collection with an auto-generated ID.
 * 
 * @param collection - The collection to add to ("users")
 * @param data - Object containing the item data (any properties except id)
 * @returns Promise<{ id: number; [key: string]: any }> - The created item with generated id
 * 
 * @example
 * ```typescript
 * const newUser = await addItem("users", { 
 *   name: "John Doe", 
 *   isadmin: false 
 * });
 * // Returns: { id: 3, name: "John Doe", isadmin: false }
 * ```
 * 
 * @throws {Error} Unknown error if storage operation fails
 */

export async function addItem(
  collection: Collection,
  data: { [key: string]: any }
): Promise<{ id: number; [key: string]: any }> {
  "use server";
  try {
    const a = (await getItems(collection)) as object[];
    const id = await getNextId(collection, "id");
    const newItem = { id, ...(data as object) };
    const newItems = a ? [...a, newItem] : [newItem];
    await storage.setItem(`${collection}:data`, newItems);
    return newItem;
  } catch (e) {
    handleError(e, "addItem");
  }
}

/**
 * Deletes an item from a collection by its ID.
 * 
 * @param collection - The collection to delete from ("users")
 * @param id - The ID of the item to delete
 * @returns Promise<boolean> - Always returns true if operation completes
 * 
 * @example
 * ```typescript
 * const deleted = await deleteItem("users", 5);
 * // Returns: true (whether item existed or not)
 * ```
 * 
 * @throws {Error} Collection empty error if collection doesn't exist or is empty
 */
export async function deleteItem(
  collection: Collection,
  id: number
): Promise<boolean> {
  "use server";
  try {
    const a = (await getItems(collection)) as object[];
    const newItems = a.filter((item: any) => item.id !== id);
    await storage.setItem(`${collection}:data`, newItems);
    return true;
  } catch (e) {
    handleError(e, "deleteItem");
  }
}

/**
 * Updates an existing item in a collection by its ID.
 * 
 * @param collection - The collection containing the item ("users")  
 * @param data - Data object containing id and fields to update
 * @returns Promise<{ id: number; [key: string]: any }> - The complete updated item
 * 
 * @example
 * ```typescript
 * const updatedUser = await updateItem("users", { 
 *   id: 2,
 *   name: "Jane Smith", 
 *   isadmin: true 
 * });
 * // Returns: { id: 2, name: "Jane Smith", isadmin: true, ...otherFields }
 * ```
 * 
 * @throws {Error} Collection empty error if collection doesn't exist
 * @throws {Error} Item not found error if ID doesn't exist  
 * @throws {Error} Unknown error if storage operation fails
 */
//TODO: create a getData function that throws collection empty error to save repitition
export async function updateItem(
  collection: Collection,
  data: { id: number; [key: string]: any }
): Promise<{ id: number; [key: string]: any }> {
  "use server";
  try {
    const { id } = data;
    // get all items
    const allItems = (await getItems(collection)) as { id: number; [key: string]: any }[];
    if (allItems.length === 0) {
      throw new Error(dbErrors.emptyCollection("updateItem", collection));
    }
    // find item index
    const index = allItems.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new Error(dbErrors.itemNotFound("updateItem", id.toString()));
    }
    // create updated item
    const updatedItem = { ...allItems[index], ...data };
    allItems[index] = updatedItem;
    await storage.setItem(`${collection}:data`, allItems);
    return updatedItem;
  } catch (e) {
    handleError(e, "updateItem");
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

// export async function getData<T>(
//   collection: string,
//   item: string
// ): Promise<T | null> {
//   'use server'
//   const r = (await storage.getItem(`${collection}:${item}`)) as T | null
//   return r
// }

// export async function setData<T extends { id: number }>(
//   collection: string,
//   item: string,
//   data: T[] | number
// ): Promise<void> {
//   'use server'
//   try {
//     await storage.setItem(`${collection}:${item}`, data)
//   } catch (e) {
//     const msg = e instanceof Error ? e.message : String(e)
//     throw new Error(msg)
//   }
// }
