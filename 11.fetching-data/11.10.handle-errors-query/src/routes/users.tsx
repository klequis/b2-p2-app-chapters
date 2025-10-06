import { createAsyncStore, RouteDefinition } from "@solidjs/router";
import { createEffect, For, Match, Show, Switch } from "solid-js";
import { getUsers } from "~/lib/api";
import type { User } from "~/types";

function SingleUser(props: { user: User }) {
  return (
    <li class="user-li">
      <span>
        {props.user.id}, {props.user.name},{" "}
        {props.user.admin ? "is admin" : "not admin"}
      </span>
    </li>
  );
}

export const route = {
  preload() {
    getUsers();
  },
} satisfies RouteDefinition;

//* sorted users. could make function
//* each={users()?.sort((a,b) => a.id - b.id)}
//* OR use !
//* each={users()!.sort((a,b) => a.id - b.id)}

export default function Users() {
  const users = createAsyncStore(() => getUsers());
  // createEffect(() => {
  //   console.log('users', users());
  // })
  return (
    <>
      <h1>Users</h1>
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
    </>
  );
}
