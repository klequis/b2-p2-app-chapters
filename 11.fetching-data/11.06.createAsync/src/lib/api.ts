import type { User } from "~/types";
import { query } from "@solidjs/router";
import { getData } from "./db";

export const getUsers = query(async (): Promise<User[]> => {
  "use server";
  const data = (await getData("users", "data")) as User[];
  if (!data) return [];
  return data;
}, "getUsers");
