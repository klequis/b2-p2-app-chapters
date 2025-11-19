import {
  A,
  createAsyncStore,
  RouteDefinition,
  useSubmission,
} from '@solidjs/router'
import { createEffect, For, Show, Match, Switch, Suspense } from 'solid-js'
import type { User } from '~/types'
import { getUsers, deleteUser } from '~/client-api/query-action'
import { DisplayUser } from '~/components/display-user'
import { Alert } from '~/components/alert'
import { Component } from '~/components/component/component'
import { ResetData } from '~/components/reset-data'
// tmp utils
import { logSubmission } from '~/utils/log-submission'
import { log, logFn } from '~/utils'

import { ButtonBar } from '~/components/button-bar'

export const route = {
  preload() {
    getUsers()
  },
} satisfies RouteDefinition

/*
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
  const sub = useSubmission(deleteUser)

  // createEffect(() => {
  //   console.log('sub', sub.input?.[0])
  // })

  return (
    <Component filename="users/(users).tsx" isRouteRoot={true} title="Users">
      {/* //TODO: add user functionality */}
      <ButtonBar
        right={
          <>
            {/* <a class="btn btn-green btn-xs" href="/users/add">Add User</a> */}
            <button class="btn btn-blue btn-xs">
              <A href="/users/add">Add User</A>
            </button>
            <ResetData dataset="users" />
            <button class="btn btn-cyan btn-md">Click me</button>
            <button class="btn btn-blue btn-md">Click me</button>
            <button class="btn btn-green btn-sm">Success</button>
            <button class="btn btn-red btn-lg">Delete</button>
          </>
        }
      />

      {/* Delete Status Alert */}
      <Show when={sub.pending}>
        <Alert mode="danger">
          <div class="flex items-center">
            <div>
              <span class="font-semibold">
                Deleting user #{sub.input?.[0].toString()}
              </span>
              <br />
              <span class="text-sm">
                {getUserNameById(users().data, sub.input?.[0] as number)}
              </span>
            </div>
          </div>
        </Alert>
      </Show>

      {/* Users Content */}
      <div class="card">
        {/* <div class="card-body"> */}
        <Suspense
          fallback={
            <Alert mode="info">Suspense fallback: Loading users...</Alert>
          }
        >
          <Switch
            fallback={
              <Alert mode="danger">
                <h2>Switch fallback: Case not covered by switch</h2>
              </Alert>
            }
          >
            <Match when={!users().success}>
              <Alert mode="danger">
                <h2>Fetch of users failed: `users.success === false`</h2>
                <p class="mb-2">{users().error?.message}</p>
                {users().error?.tip && (
                  <div class="mt-2 p-3 bg-yellow-50 text-yellow-800 rounded">
                    <strong>Tip:</strong> {users().error?.tip}
                  </div>
                )}
              </Alert>
            </Match>

            <Match when={users().data.length === 0}>
              <h3 class="text-lg font-medium mb-2">No users found</h3>
            </Match>

            <Match when={users().data.length > 0}>
              <div class="overflow-x-auto">
                <table class="w-full table-auto">
                  <TableHead />
                  <tbody>
                    <For each={users().data}>
                      {(u: User) => <DisplayUser user={u} />}
                    </For>
                  </tbody>
                </table>
              </div>
            </Match>
          </Switch>
        </Suspense>
      </div>
      {/* </div> */}
    </Component>
  )
}

function TableHead() {
  return (
    <thead>
      {/* thead > tr */}
      <tr class="text-left bg-gray-100">
        {/* thead > tr > th */}
        <th class="py-1 px-2">ID</th>
        <th class="py-1 px-2">Name</th>
        <th class="py-1 px-2">Age</th>
        <th class="py-1 px-2">Actions</th>
      </tr>
    </thead>
  )
}
