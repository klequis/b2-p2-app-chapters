import { createStorage, StorageValue } from "unstorage";
import fsLiteDriver from "unstorage/drivers/fs-lite";
import { logFn } from "../utils/logFn";
import { log } from "../utils/log";

export enum DBErrorCode {
  ITEM_NOT_FOUND = "ITEM_NOT_FOUND", // done
  COLLECTION_NOT_FOUND = "COLLECTION_NOT_FOUND", // done
  COLLECTION_EMPTY = "COLLECTION_EMPTY", // done
  INVALID_DATA = "INVALID_DATA", 
  UNKNOWN_ERROR = "UNKNOWN_ERROR",
}

const itemNotFound = (itemId: number) => JSON.stringify({ errNum: DBErrorCode.ITEM_NOT_FOUND, message: `Item with id ${itemId} not found` });
const collectionNotFound = (collectionName: string) => JSON.stringify({ errNum: DBErrorCode.COLLECTION_NOT_FOUND, message: `Collection ${collectionName} not found` });
const collectionEmpty = (collectionName: string) => JSON.stringify({ errNum: DBErrorCode.COLLECTION_EMPTY, message: `Collection ${collectionName} is empty` });
const invalidData = (details: string) => JSON.stringify({ errNum: DBErrorCode.INVALID_DATA, message: `Invalid data: ${details}` });
const unknownError = (details: string) => JSON.stringify({ errNum: DBErrorCode.UNKNOWN_ERROR, message: `Unknown error` });

const storage = createStorage({
  driver: fsLiteDriver({
    base: "src/db/data",
  }),
});

export async function getItems(collection: string, item: string): Promise<StorageValue> {
  "use server";
  // log('red', '************ DB before getItem')
  // const r: string | number | boolean | object | null
  const r = await storage.getItem(`${collection}:${item}`);
  // log('red', '************ DB after getItem')
  // throw new Error('Simulated getData error')
  return r;
}

type Collection = "users" | "counter";

/**
 *
 * @param collection users | "counter"
 * @param data
 */
export async function resetData(
  collection: Collection,
  data: object[] | number
): Promise<void> {
  "use server";
  try {
    await storage.setItem(`${collection}:data`, data || "");
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    throw new Error(msg);
  }
}

export async function addItem<T extends { id: number }>(
  collection: Collection,
  data: Omit<T, "id">
): Promise<T> {
  "use server";
  const a = (await getItems(collection, "data")) as object[] | null;
  const id = await getNextId(collection, "id");
  const newItem = { id, ...(data as object) } as T;
  const newItems = a ? [...a, newItem] : [newItem];
  await storage.setItem(`${collection}:data`, newItems);
  return newItem;
}

export async function deleteItem(
  collection: Collection,
  id: number
): Promise<boolean> {
  "use server";
  const a = (await getItems(collection, "data")) as object[] | null;
  if (a) {
    const newItems = a.filter((item: any) => item.id !== id);
    await storage.setItem(`${collection}:data`, newItems);
    return true;
  } else {
    // throw new Error(`Item with id ${id} not found`);
    throw new Error(collectionEmpty(collection));
  }
}


//TODO: create a getData function that throws collection empty error to save repitition
export async function updateItem<T extends { id: number }>(
  collection: Collection,
  id: number,
  data: Partial<T>
): Promise<T> {
  "use server";
  // get all items
  const   allItems = (await getItems(collection, "data")) as T[] | null;
  if (!allItems) {
    throw new Error(collectionEmpty(collection));
  }
  // find item index
  const index = allItems.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new Error(itemNotFound(id));
  }
  // create updated item
  const updatedItem = { ...allItems[index], ...data };
  allItems[index] = updatedItem;
  await storage.setItem(`${collection}:data`, allItems);
  return updatedItem;
}

export async function getNextId(collection: string, item: string) {
  "use server";
  logFn('db/index', 'getNextId');
  const r = (await storage.getItem(`${collection}:${item}`)) as number | null;
  const newId = r ? r + 1 : 1;
  log('green', 'getNextId newId:', newId);
  await storage.setItem(`${collection}:${item}`, newId);
  return newId;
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
