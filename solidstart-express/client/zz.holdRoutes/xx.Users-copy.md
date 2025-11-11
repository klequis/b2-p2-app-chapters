import { createAsyncStore, RouteDefinition, Navigate } from '@solidjs/router'
import { createEffect, For, Match, Show, Switch } from 'solid-js'
import { getUsers } from '~/client-api/query-action'
import type { User } from '~/types'
import { AddUser } from '~/components/AddUser'
import { log } from '~/utils/log'
import Fatal from '~/components/Fatal'

function SingleUser(props: { user: User }) {
  return (
    <li class="user-li">
      <span>
        {props.user.id}, {props.user.name},{' '}
        {props.user.isadmin ? 'is admin' : 'not admin'}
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

//! const users: AccessorWithLatest<Error | User[] | undefined>

export default function Users() {
  const users = createAsyncStore(() => getUsers())
  createEffect(() => {
    if (users()) {
      log('blue', '-----------------------------------------')
      console.log('Users component - users data:', users() instanceof Error)
      log('blue', '-----------------------------------------')
    }
  })

  return (
    <>
      <h1>Users</h1>
      <Show when={users() instanceof Error}>
        {/* <div class="error">
          <h2>Error loading users</h2>
          <p>{(users() as Error).message}</p>
        </div> */}
        <Fatal error={users() as Error} />
      </Show>
      <Show when={!(users() instanceof Error)}>
        <Switch fallback={'<div>Loading users...</div}'}>
          <Match when={users()?.length === 0}>No users found</Match>
          <Match when={users()?.length > 0}>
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
