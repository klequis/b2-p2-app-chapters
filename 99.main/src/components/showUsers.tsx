import {
  createSignal,
  For,
  Match,
  Show,
  Switch,
} from "solid-js";
import { createAsync} from "@solidjs/router";
import { getAllUsers, updateUser, deleteUser } from "~/lib/api";
import type  { User } from "~/types";

const log = console.log;

function SingleUser(props: { user: User }) {
  let nameInput: HTMLInputElement | undefined;
  const [isEditing, setIsEditing] = createSignal(false);

  const setEditing = (b: boolean) => {
    setIsEditing(b);
    if (b) {
      nameInput?.focus();
    }
  };
  const handleKeyDown = (event: KeyboardEvent) => {
    console.log("handleKeyDown", event.key);
    if (event.key === "Escape") {
      event.preventDefault();
      setEditing(false);
    }
  };
  return (
    <Switch>
      <Match when={!isEditing()}>
        <li class="user-li">
          <span onDblClick={() => setEditing(true)}>
            {props.user.id}, {props.user.name}, {props.user.admin}
          </span>
          <button onClick={() => setEditing(true)}>Edit</button>
          <form action={deleteUser.with(props.user.id)} method="post">
            <button>Delete</button>
          </form>
        </li>
      </Match>
      <Match when={isEditing()}>
        <li class="user-li">
          <form
            class="bg-red"
            action={updateUser}
            method={"post"}
          >
            <label for="userid">ID</label>
            <label>{props.user.id}</label>
            <input
              type="text"
              name="userid"
              id="userid"
              value={props.user.id}
              hidden
            />
            <label for="name">Name</label>
            <input
              ref={nameInput}
              type="text"
              name="name"
              id="name"
              value={props.user.name}
              required
            />
            <input type="checkbox" name="isadmin" id="isadmin" value="true" />
            <button onClick={() => setEditing(false)}>Cancel</button>
            <button type="submit">Done</button>
          </form>
        </li>
      </Match>
    </Switch>
  );
}

export function ShowUsers() {
  const users = createAsync(() => getAllUsers());
  // const contactsLength = () => contacts()?.length || 0;
  // https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#non-null-assertion-operator-postfix-
  //* `users()?.length! > 0` the `!` is well protected
  //*  by <Show when={users()}> and we can safely use
  //*  the non-null assertion operator `!` to tell TypeScript
  //*  that `users()?.length` will not be null or undefined.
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
