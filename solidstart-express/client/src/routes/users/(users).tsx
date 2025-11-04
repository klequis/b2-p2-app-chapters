import {
  A,
  createAsyncStore,
  useNavigate,
  RouteDefinition,
  useSubmission,
} from '@solidjs/router'
import { createEffect, For, Show, Match, Switch, Suspense } from 'solid-js'
import type { User } from '~/types'
import { getUsers, deleteUser } from '~/client-api/query-action'
import { log, logFn } from '~/utils'
// import Fatal from '~/components/fatal'
import { DisplayUser } from '~/components/display-user'
import { Alert } from '~/components/alert'
import { logSubmission } from '~/utils/log-submission'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'

export const route = {
  preload() {
    getUsers()
  },
} satisfies RouteDefinition

/*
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
*/

const getUserById = (users: User[], id: number): User | undefined => {
  return users.find((u) => u.id === id)
}

const getUserNameById = (users: User[], id: number): string => {
  const user = getUserById(users, id)
  return user ? user.name : 'Unknown User'
}

export default function Users() {
  const users = createAsyncStore(() => getUsers(), {
    //* setting a typed initial value simplifies the syntax
    //* in the JSX in the rturn statement.
    //TODO: If you have time, explain
    //TODO: what it would be if you din't set the initial value
    //TODO: maybe show what it would be if the return type were simplier
    initialValue: { success: true, data: [] as User[], error: null },
  })
  const navigate = useNavigate()
  const sub = useSubmission(deleteUser)

  createEffect(() => {
    console.log('sub', sub.input?.[0])
  })

  return (
    <Component>
      <Filename text="users/(users).tsx" small />
      <h1>Users</h1>
      <Show when={sub.pending}>
        <Alert mode="danger">
          <p>Deleting user {sub.input?.[0].toString()}</p>
          <p>{getUserNameById(users().data, sub.input?.[0] as number)}</p>
        </Alert>
      </Show>
      <Suspense fallback={<Alert>Loading users...</Alert>}>
        <Switch
          fallback={
            <Alert mode="danger">
              <h2>Switch fallback: Case not covered by switch</h2>
            </Alert>
          }
        >
          <Match when={!users().success}>
            <Alert mode="danger">
              <h2>`users.success === false`</h2>
              <p>{users().error?.message}</p>
              {users().error?.tip && <p>Tip: {users().error?.tip}</p>}
            </Alert>
          </Match>
          <Match when={users().data.length === 0}>
            <Alert mode="info">
              <h2>No users found</h2>
            </Alert>
          </Match>
          <Match when={users().data.length > 0}>
            <For each={users().data}>
              {(u: User) => <DisplayUser user={u} />}
            </For>
          </Match>
        </Switch>
      </Suspense>
      <Button variant="success" onClick={() => navigate('/users/add')}>Add User</Button>
    </Component>
  )
}
