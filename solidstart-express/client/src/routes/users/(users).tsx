import {
  createAsyncStore,
  useNavigate,
  RouteDefinition,
  useSubmission,
} from '@solidjs/router'
import {
  createEffect,
  createSignal,
  onCleanup,
  For,
  Show,
  Match,
  Switch,
  Suspense,
} from 'solid-js'
import type { User } from '~/types'
import { getUsers, deleteUser } from '~/client-api/query-action'
import { DisplayUser } from '~/components/display-user'
import { Alert } from '~/components/alert'
import { Component } from '~/components/component'
import { PageTitle } from '~/components/page-title'
import { resetData } from '~/client-api/query-action'
import { logSubmission } from '~/utils/log-submission'
import { log, logFn } from '~/utils'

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

  const handleAddUser = () => {
    navigate('/users/add')
  }

  const handleAddFirstUser = () => {
    navigate('/users/add')
  }

  const [toast, setToast] = createSignal<{
    message: string
    type: 'success' | 'error'
  } | null>(null)
  let toastTimer: number | undefined

  onCleanup(() => {
    if (toastTimer) clearTimeout(toastTimer)
  })

  return (
    <Component filename="users/(users).tsx">
      <div class="flex justify-between items-center mb-4 gap-2">
        <PageTitle text="Users" />

        {/* //TODO: add user functionality */}
        {/* //TODO: reset users functionality */}
      </div>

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
              <h3 class="text-gray-600 text-lg font-medium mb-2">
                No users found
              </h3>
              <p class="text-gray-500 mb-4">
                Get started by adding your first user
              </p>
              {/* //TODO: add first user button? */}
            </Match>

            <Match when={users().data.length > 0}>
              <div class="mb-3">
                <span class="text-sm text-gray-500">
                  Showing {users().data.length} user
                  {users().data.length !== 1 ? 's' : ''}
                </span>
              </div>
              <div>
                <table>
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
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
        <th>Actions</th>
      </tr>
    </thead>
  )
}
