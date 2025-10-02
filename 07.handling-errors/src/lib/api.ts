import type { User } from "~/types";
import { action, query } from "@solidjs/router";
import { getData, setData } from "./db";
import { arrayInsertObj } from "~/utils";

const log = console.log

export const getAllUsers = query(async (): Promise<User[]> => {
  "use server";
  const data = (await getData("users", "data")) as User[];
  // log('getAllUsers query throwing')
  // throw new Error('getAllUsers query threw')
  if (!data) return [];
  return data;
}, "getAllUsers");

export const addUser = action(async (formData: FormData) => {
  "use server";
    // log('addUser throwing')
    // throw new Error('addUser action threw')
    const name = formData.get("name") as string;
    const admin = formData.get("isadmin") === "true" ? true : false;
    const allUsers = await getAllUsers()
    
    const newId = await _nextID()
    const newUser = {id: newId, name, admin}
    const newUsers = arrayInsertObj(newUser, allUsers)
    await Promise.all([
      setData("users", "data", newUsers),
      setData("users", "counter", newId),
    ]);
}, "addUser");

async function _nextID(): Promise<number> {
  const a = (await getData("users", "counter")) as number | null;
  return a === null ? 0 : a + 1;
}