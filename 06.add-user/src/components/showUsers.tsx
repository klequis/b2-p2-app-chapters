import { createAsync } from "@solidjs/router";
import { For, Match, Show, Switch } from "solid-js";
import { getAllUsers } from "~/lib/api";
import type { User } from "~/types";

function SingleUser(props: {user: User}) {
  return (
    <li class="user-li">
      <span>
        {props.user.id}, {props.user.name}, {props.user.admin ? "is admin" : "not admin"}
      </span>
    </li>
  );
}

//* sorted users. could make function
//* each={users()?.sort((a,b) => a.id - b.id)}
//* OR use !
//* each={users()!.sort((a,b) => a.id - b.id)}

export function ShowUsers() {
  const users = createAsync(() => getAllUsers());
  return (
    <Show when={users()}>
      <Switch fallback={<div>Loading...</div>}>
        <Match when={users()?.length === 0}>No users found</Match>
        <Match when={users()?.length! > 0}>
          <ul>
            <For each={users()}>{(u) => <SingleUser user={u} />}</For>
          </ul>
        </Match>
      </Switch>
    </Show>
  );
}

/*
  - Argument of type '(a: User, b: User) => boolean' 
  - is not assignable to parameter of type '(a: User, b: User) => number'.
  - Type 'boolean' is not assignable to type 'number'.ts(2345)
*/