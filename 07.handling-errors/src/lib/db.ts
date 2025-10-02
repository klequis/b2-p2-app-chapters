import { createStorage } from "unstorage";
import fsLiteDriver from "unstorage/drivers/fs-lite";

const storage = createStorage({
  driver: fsLiteDriver({
    base: "./.data",
  }),
});

export async function getData<T>(
  collection: string,
  item: string
): Promise<T | null> {
  "use server";
  const r = (await storage.getItem(`${collection}:${item}`)) as T | null;
  return r;
}

export async function setData<T extends { id: number }>(
  collection: string,
  item: string,
  data: T[] | number
): Promise<void> {
  "use server";

  try {
    // console.log("db.setData throwing");
    // throw new Error("db.setData threw");
    await storage.setItem(`${collection}:${item}`, data);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    throw new Error(msg);
  }
}
