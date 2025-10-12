import { createAsyncStore, RouteDefinition } from '@solidjs/router'
import { createEffect, For, Match, Show, Switch } from 'solid-js'
import { getUsers } from '~/lib/api'
import type { User } from '~/types'
import { AddUser } from '~/components/addUser'

function SingleUser(props: { user: User }) {
  return (
    <li class="user-li">
      <span>
        {props.user.id}, {props.user.name},{' '}
        {props.user.admin ? 'is admin' : 'not admin'}
      </span>
    </li>
  )
}

export const route = {
  preload() {
    getUsers()
  },
} satisfies RouteDefinition

//? Sorting
//? -------
//* sorted users. could make function
//* each={users()?.sort((a,b) => a.id - b.id)}
//* OR use !
//* each={users()!.sort((a,b) => a.id - b.id)}

//? Use of "!" non-null assertion operator
//? --------------------------------------
// const contactsLength = () => contacts()?.length || 0;
// https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#non-null-assertion-operator-postfix-
//* `users()?.length! > 0` the `!` is well protected
//*  by <Show when={users()}> and we can safely use
//*  the non-null assertion operator `!` to tell TypeScript
//*  that `users()?.length` will not be null or undefined.

export default function Users() {
  const users = createAsyncStore(() => getUsers())
  createEffect(() => {
    if (users()) {
      console.log('Users component - users data:', users());
    }
  })

  return (
    <>
      <h1>Users</h1>
      <Show when={users()}>
        <Switch fallback={<div>userss.tsx fallback: Loading...</div>}>
          <Match when={users()?.length === 0}>No users found</Match>
          <Match when={users()?.length! > 0}>
            <ul>
              <For each={users()}>{(u) => <SingleUser user={u} />}</For>
            </ul>
          </Match>
        </Switch>
      </Show>
      <AddUser />
    </>
  )
}
