import { createAsyncStore, RouteDefinition, Navigate } from '@solidjs/router'
import { createEffect, For, Match, Show, Switch } from 'solid-js'
import { getUsers, type UserResponse } from '~/lib/api'
import type { User } from '~/types'
import { AddUser } from '~/components/addUser'
import { log } from '~/utils/log'
import Fatal from '~/components/fatal'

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

//! const users: AccessorWithLatest<Error | User[] | undefined>

/*
const users: AccessorWithLatest<never[] | {
    success: boolean;
    data: never[];
    error: string;
} | {
    success: boolean;
    data: User[];
    error: null;
} | undefined>

*/

/*
  const users: AccessorWithLatest<never[] | {
      success: boolean;
      data: User[];
      error: string;
  } | {
      success: boolean;
      data: User[];
      error: null;
  } | undefined>
*/

export default function Users() {
  const users = createAsyncStore(() => getUsers())

  //! if success -> render users or "no users found"
  //! if !success -> <Fatal message={users()?.error} />
  

  createEffect(() => {
    if (users()) {
      const u = users()
      log('blue', 'u:', u)
      log('blue', 'u():', u())
      if (!(u!.success)) {
        // log('red', 'Users component - error:', u.error)
        // throw new Error(u.error || 'Unknown error in Users component')
       log('blue', 'Users u.error:', u!.error) 
      } else {
        log('blue', 'Users u.data:', u!.data)
      }
      log('blue', 'ZZZZ Users component:', users()?.data  )
      // console.log(users())
      // log('blue', '-----------------------------------------')
      // console.log('Users component - users data:', users() instanceof Error)
      // log('blue', '-----------------------------------------')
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
