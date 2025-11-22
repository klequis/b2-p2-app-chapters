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
      <hr />
      <div style={{ display: 'flex', gap: '30px'}}>
        <button class="btn">Test</button>
        <button class="btn-new">Link</button>
      </div>
      <div>
        <button class="btn btn-success">Test</button>
        <button class="btn-new btn-new-success">Link</button>
        <button class="btn-new btn-success">Link</button>
        <button class="btn btn-success-active">Active</button>
      </div>
      <hr />
      <ButtonBar
        right={
          <>
            <button class="btn">
              <A href="/users/add">Add User</A>
            </button>
            <ResetData dataset="users" />
          </>
        }
      />

      {/* Delete Status Alert */}
      <Show when={sub.pending}>
        <Alert mode="danger">
          <div>
            <div>
              <span>Deleting user #{sub.input?.[0].toString()}</span>
              <br />
              <span>
                {getUserNameById(users().data, sub.input?.[0] as number)}
              </span>
            </div>
          </div>
        </Alert>
      </Show>

      {/* Users Content */}
      <div>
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
                <p>{users().error?.message}</p>
                {users().error?.tip && (
                  <div>
                    <strong>Tip:</strong> {users().error?.tip}
                  </div>
                )}
              </Alert>
            </Match>

            <Match when={users().data.length === 0}>
              <h3>No users found</h3>
            </Match>

            <Match when={users().data.length > 0}>
              <div>
                <table class="table table-sm table-hover">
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
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
        <th>Actions</th>
      </tr>
    </thead>
  )
}
