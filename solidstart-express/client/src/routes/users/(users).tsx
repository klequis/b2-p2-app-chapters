import {
  createAsyncStore,
  useNavigate,
  RouteDefinition,
  useSubmission,
} from '@solidjs/router'
import { createEffect, createSignal, onCleanup, For, Show, Match, Switch, Suspense } from 'solid-js'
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

  const [toast, setToast] = createSignal<{ message: string; type: 'success' | 'error' } | null>(null)
  let toastTimer: number | undefined

  onCleanup(() => {
    if (toastTimer) clearTimeout(toastTimer)
  })

  async function handleResetUsers() {
    const ok = window.confirm('Reset users to default? This will overwrite current users.')
    if (!ok) return
    try {
      console.log('Reset Users button clicked')
      const result = await resetData('users')
      console.log('Reset Users result:', result)
      if (result?.success) {
        // refetch users
        await getUsers()
        setToast({ message: 'Users reset to default', type: 'success' })
      } else {
        setToast({ message: 'Failed to reset users', type: 'error' })
      }
    } catch (e) {
      console.error('reset error', e)
      setToast({ message: 'Error resetting users', type: 'error' })
    }
    // hide toast after 3s
    if (toastTimer) clearTimeout(toastTimer)
    // @ts-ignore - window.setTimeout returns number
    toastTimer = window.setTimeout(() => setToast(null), 3000)
  }

  return (
    <Component filename="users/(users).tsx">
      {/* Page Header with Actions */}
      <div class="flex justify-between items-center mb-4 gap-2">
        <PageTitle text="Users" />
        <Show when={toast()}>
          <div class={`fixed top-4 right-4 px-4 py-2 rounded shadow text-white ${toast()!.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
            {toast()!.message}
          </div>
        </Show>
        <div class="flex gap-2">
          <button class="btn-success" onClick={handleAddUser}>
            <svg
              class="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Add User
          </button>
          <button
            class="btn-danger"
            onClick={handleResetUsers}
            type="button"
            title="Reset users to default"
          >
            <svg
              class="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 4v16m16-16v16M4 12h16"
              />
            </svg>
            Reset Users
          </button>
        </div>
      </div>

      {/* Delete Status Alert */}
      <Show when={sub.pending}>
        <Alert mode="danger">
          <div class="flex items-center">
            <svg class="animate-spin mr-3 h-5 w-5" viewBox="0 0 24 24">
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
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
        <div class="card-body">
          <Suspense
            fallback={
              <div class="text-center py-5">
                <div class="spinner"></div>
                <span class="ml-3 text-subtitle">Loading users...</span>
              </div>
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
                  <h2>`users.success === false`</h2>
                  <p class="mb-2">{users().error?.message}</p>
                  {users().error?.tip && (
                    <div class="mt-2 p-3 bg-yellow-50 text-yellow-800 rounded">
                      <strong>Tip:</strong> {users().error?.tip}
                    </div>
                  )}
                </Alert>
              </Match>

              <Match when={users().data.length === 0}>
                <div class="text-center py-5">
                  <div class="mb-3">
                    <svg
                      class="mx-auto w-12 h-12 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-gray-600 text-lg font-medium mb-2">
                    No users found
                  </h3>
                  <p class="text-gray-500 mb-4">
                    Get started by adding your first user
                  </p>
                  <button
                    class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    onClick={handleAddFirstUser}
                  >
                    <svg
                      class="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                    Add First User
                  </button>
                </div>
              </Match>

              <Match when={users().data.length > 0}>
                <div class="mb-3">
                  <span class="text-sm text-gray-500">
                    Showing {users().data.length} user
                    {users().data.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <table class="w-full">
                  <thead>
                    <tr>
                      <th class="table-header">ID</th>
                      <th class="table-header">Name</th>
                      <th class="table-header">Age</th>
                      <th class="table-header">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <For each={users().data}>
                      {(u: User) => <DisplayUser user={u} />}
                    </For>
                  </tbody>
                </table>
              </Match>
            </Switch>
          </Suspense>
        </div>
      </div>
    </Component>
  )
}
