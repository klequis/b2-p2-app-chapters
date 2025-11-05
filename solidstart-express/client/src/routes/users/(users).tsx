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
      <div class="container-fluid">
        <div class="row">
          <div class="col-12">
            <Filename text="users/(users).tsx" small />
            
            {/* Page Header */}
            <div class="d-flex justify-content-between align-items-center mb-4">
              <h1 class="mb-0">Users</h1>
              <Button variant="success" onClick={() => navigate('/users/add')}>
                <i class="bi bi-plus-circle me-2"></i>Add User
              </Button>
            </div>

            {/* Delete Status Alert */}
            <Show when={sub.pending}>
              <Alert mode="danger">
                <div class="d-flex align-items-center">
                  <div class="spinner-border spinner-border-sm me-3" role="status">
                    <span class="visually-hidden">Loading...</span>
                  </div>
                  <div>
                    <strong>Deleting user #{sub.input?.[0].toString()}</strong>
                    <br />
                    <small>{getUserNameById(users().data, sub.input?.[0] as number)}</small>
                  </div>
                </div>
              </Alert>
            </Show>

            {/* Users Content */}
            <div class="card">
              <div class="card-body">
                <Suspense fallback={
                  <div class="text-center py-5">
                    <div class="spinner-border text-primary me-3" role="status">
                      <span class="visually-hidden">Loading...</span>
                    </div>
                    <span class="text-muted">Loading users...</span>
                  </div>
                }>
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
                          <div class="alert alert-warning mt-2">
                            <strong>Tip:</strong> {users().error?.tip}
                          </div>
                        )}
                      </Alert>
                    </Match>
                    
                    <Match when={users().data.length === 0}>
                      <div class="text-center py-5">
                        <div class="mb-3">
                          <i class="bi bi-people text-muted" style="font-size: 3rem;"></i>
                        </div>
                        <h3 class="text-muted mb-2">No users found</h3>
                        <p class="text-muted mb-4">Get started by adding your first user</p>
                        <Button variant="primary" onClick={() => navigate('/users/add')}>
                          <i class="bi bi-plus-circle me-2"></i>Add First User
                        </Button>
                      </div>
                    </Match>
                    
                    <Match when={users().data.length > 0}>
                      <div class="mb-3">
                        <small class="text-muted">
                          Showing {users().data.length} user{users().data.length !== 1 ? 's' : ''}
                        </small>
                      </div>
                      <div class="row g-3">
                        <For each={users().data}>
                          {(u: User) => (
                            <div class="col-12 col-md-6 col-lg-4">
                              <DisplayUser user={u} />
                            </div>
                          )}
                        </For>
                      </div>
                    </Match>
                  </Switch>
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Component>
  )
}
