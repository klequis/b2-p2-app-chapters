import type { User } from "~/types";
import { query } from "@solidjs/router";
import { getData } from "./db";

export const getUsers = query(
  async (id?: string): Promise<User[]> => {
    "use server";
    const data = (await getData("users", "data")) as User[];
    if (!data) return [];

    if (id) {
      const a =  data.find((user) => user.id === Number(id));
      return a ? [a] : [];
    }
    return data;
  },
  "getUsers"
);
