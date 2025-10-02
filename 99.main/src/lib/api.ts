import type { User } from "~/types";
import { action, json, query } from "@solidjs/router";
import { getData, setData } from "./db";
import { validateNumber, arrayReplaceObj, logFn } from "~/utils";

const log = console.log;
const modName = "api.ts";

export const getAllUsers = query(async (): Promise<User[]> => {
  "use server";
  const data = (await getData("users", "data")) as User[];
  if (!data) return [];
  return data;
}, "getAllUsers");

//* TypeScript suggest using `crypto.randomUUID()` for `id`
//* It is a 'string'
//*  const x = crypto.randomUUID();

export const addUser = action(async (formData: FormData) => {
  "use server";
  log("api.addUser");
  try {
    const name = formData.get("name") as string;
    const admin = formData.get("isadmin") === "true" ? true : false;
    _addUser(name, admin);
    // return redirect("/errInJSON");
  } catch (e) {
    // log("e:", e);
    const msg = e instanceof Error ? e.message : String(e);
    throw new Error(msg);
  }
}, "addUser");

export const addUserUseAction = action(async (name: string, admin: boolean) => {
  "use server";
  log("api.addUserUseAction");
  try {
    if (name.length < 1)
      return json(new Error("Name must be at lease one character."));
    _addUser(name, admin);
    // return redirect("/errInJSON");
  } catch (e) {
    // log("e:", e);
    const msg = e instanceof Error ? e.message : String(e);
    throw new Error(msg);
  }
}, "addUser");

export const deleteUser = action(
  async (id: number /*, formData: FormData*/) => {
    "use server";
    // logFn(modName, "deleteUser");
    try {
      const idAsNum = Number(id);
      // log("id", id);
      if (!validateNumber(idAsNum))
        return json(new Error("Missing param 'id'"));
      const allUsers = await getAllUsers();
      // log("allUsers", allUsers);
      const user = allUsers.find((u) => u.id === idAsNum);
      // log("user", user);
      if (!user) return json(new Error(`Unknown ID: ${id}`));
      const newUsers = allUsers.filter((u) => u.id !== idAsNum);
      // log("newUsers", newUsers);
      await _setUsers(newUsers);
      // return redirect("/errInJSON");
    } catch (e) {
      // log("e:", e);
      const msg = e instanceof Error ? e.message : String(e);
      throw new Error(msg);
    }
  },
  "deleteUser"
);

const d = [
  { id: 4, name: "a", admin: false, default: false },
  { id: 6, name: "c", admin: false, default: false },
  { id: 7, name: "a", admin: false, default: false },
  { id: 8, name: "d", admin: false, default: false },
];

/**
 * User | Error
 */

export const updateUser = action(async (formData: FormData) => {
  "use server";

  logFn(modName, "updateUser");
  // _validateUser(formData);
  try {
    const userIn = _validateUser(formData);
    log("userIn", userIn);
    // check if it was an error
    const allUsers = await getAllUsers();
    log("allUsers", allUsers);
    if (allUsers instanceof Error) return allUsers;
    const newUser = userIn as User;
    log("newUser", newUser);
    // const userCurrent = allUsers.find((u) => u.id === userIn.id);
    // We know user is not an error so can cast it to a user
    const idx = allUsers.findIndex((u: User) => u.id === newUser.id);
    log("idx", idx);
    if (idx === -1) return json(new Error(`Unknown ID: ${newUser.id}`));
    const newUsers = arrayReplaceObj(newUser, idx, allUsers) as User[];
    log("newUsers", newUsers);
    await _setUsers(newUsers);
    // return redirect("/errInJSON");
  } catch (e) {
    // log("e:", e);
    const msg = e instanceof Error ? e.message : String(e);
    throw new Error(msg);
  }
}, "updateUser");

/**
 *
 * @param formData
 * @returns
 * @description
 * - If user valid return User
 * - Else return new Error(string)
 */
function _validateUser(formData: FormData): User | Error {
  // logFn(modName, "validateUser");
  const id = Number(formData.get("userid"));
  const name = formData.get("name") as string;
  const admin = formData.get("isadmin") === "true" ? true : false;
  // log({ id, name, admin });
  if (!validateNumber(id)) return new Error("Invalid 'id' field.");
  if (!name || name.trim() === "") return new Error("Missing 'name' field.");
  if (typeof admin !== "boolean") return new Error("Invalid 'admin' field.");
  return { id, name, admin };
}

async function _nextID(): Promise<number> {
  const a = (await getData("users", "counter")) as number | null;
  return a === null ? 0 : a + 1;
}

async function _setUsers(users: User[], counter?: number) {
  log("_setUsers counter:", counter);
  if (counter === undefined) {
    log("set only users");
    await setData("users", "data", users);
  } else {
    await Promise.all([
      setData("users", "data", users),
      setData("users", "counter", counter),
    ]);
  }
}

async function _addUser(name: string, admin: boolean) {
  try {
    if (!name) return json(new Error("Missing param 'name'"));
    const id = await _nextID();
    log("_addUser id:", id);
    const newUser: User = { id, name, admin, default: false };
    const currentUsers = await getAllUsers();
    const newUsers = currentUsers ? [...currentUsers, newUser] : [newUser];
    _setUsers(newUsers, id);
    // return redirect("/errInJSON");
  } catch (e) {
    // log("e:", e);
    const msg = e instanceof Error ? e.message : String(e);
    throw new Error(msg);
  }
}
