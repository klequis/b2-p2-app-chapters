//* users/edit/[id].tsx
import { createEffect, Match, Show, Suspense, Switch } from 'solid-js'
import {
  createAsync,
  RouteDefinition,
  RouteSectionProps,
  useParams,
  useSubmission,
} from '@solidjs/router'
import type { User } from '~/types'
import { getUsers, updateUser } from '~/client-api/query-action'
import { logFn, log } from '~/utils'
import { Alert } from '~/components/alert'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'

export const route = {
  preload({ params }) {
    return getUsers(params.id)
  },
} satisfies RouteDefinition

/**
 * @path /users/edit/:id
 * @param id User ID
 */
export default function EditUser(props: RouteSectionProps) {
  logFn('blue', 'EditUser')
  const params = useParams()
  log('blue', '', { props, id: params.id })
  // make this an if user || []
  const user = createAsync(() => getUsers(params.id), {
    //   //* setting a typed initial value simplifies the syntax
    //   //* in the JSX in the rturn statement.
    //   //TODO: If you have time, explain
    //   //TODO: what it would be if you din't set the initial value
    //   //TODO: maybe show what it would be if the return type were simplier
    initialValue: { success: true, data: [] as User[], error: null },
  })

  createEffect(() => {
    log('blue', 'createEffect', { user: user() })
  })
  /*
- Type '{ message: string; tip?: string | undefined; } | null'
-  is not assignable to type 'string | Element'.


- Type '{ message: string; tip?: string | undefined; }' 
- is not assignable to type 'string | Element'.ts(2322)
const user: () => QueryResponse<{
    id: number;
    name: string;
    isadmin: boolean;
    isdefault: boolean;
    age?: number | undefined;
}>
*/
  // const sub = useSubmission(updateUser)
  return (
    <Component>
      <Filename text="users/edit/[id].tsx" small />
      <h2>Edit User</h2>
      <Show when={!user()}>
        <p>You should never see this because a default value was set</p>
      </Show>
      {/* !user() will always be false */}
      {/* users().length will initially be zero */}

      <Show when={user()}>
        <Switch>
          <Match when={user().error}>
            <Alert mode="danger">
              <h2>Error updating user</h2>
              <p>{user().error?.message}</p>
            </Alert>
          </Match>
          <Match when={user().data.length > 0}>
            <p>User: {JSON.stringify(user().data[0])}</p>
            <form action={updateUser} method={'post'}>
              <div class="mb-3">
                <label class="form-label" for="name">
                  Name:
                </label>
                <input
                  class="form-control-sm"
                  type="text"
                  name="name"
                  id="name"
                  value={user().data[0].name}
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label" for="age">
                  Age:
                </label>
                <input type="hidden" name="id" value={user().data[0].id} />
                <input
                  class="form-control-sm"
                  type="text"
                  name="age"
                  id="age"
                  value={user().data[0].age ?? ''}
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-check-label" for="isadmin">
                  Is admin
                </label>
                <input
                  class="form-check-input-sm"
                  type="checkbox"
                  name="isadmin"
                  id="isadmin"
                  checked={user().data[0].isadmin}
                />
              </div>
              <button type="submit">Update User</button>
            </form>
          </Match>
        </Switch>
      </Show>

      {/* <Show when={user().error} fallback={null}>
        <p style="color: red;">Error: {user().error}</p>
      </Show>
      <Show when={user().data.length === 0}>
        <p>User().data.length is 0</p>
      </Show>
      <Show when={!user().data}>
        <p>User().data is undefined</p>
      </Show>
      <Show when={user().data.length > 0} fallback={<p>Show Loading...</p>}>
        <p>User: {JSON.stringify(user().data[0])}</p>
      </Show> */}
    </Component>
  )
}
/*
return (
    <>
      <h2 class="mb-4">Edit User</h2>
      // <Show when={sub.result}>
          // <Show when={sub.result}
      // </Show>
      <Show
        when={user().data.length > 0}
        fallback={
          <div class="d-flex justify-content-center">
            <div class="spinner-border" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
          </div>
        }
      >
        <form action={updateUser} method="post">
          <input type="hidden" name="id" value={user().data[0].id} />
          <div class="d-flex mb-3">
            <label for="id" style="width: 100px;">
              ID:
            </label>
            <div style="flex: 1;">
              <label>{user().data[0].id}</label>
            </div>
          </div>
          <div class="d-flex mb-3">
            <label for="name" style="width: 100px;">
              Name:
            </label>
            <div style="flex: 1;">
              <input
                id="name"
                name="name"
                class="form-control"
                style="background-color: #2d3748; color: #e2e8f0; border-color: #4a5568;"
                value={user().data[0].name}
              />
            </div>
          </div>
          <div class="d-flex mb-3">
            <label for="age" style="width: 100px;">
              Age:
            </label>
            <div style="flex: 1;">
              <input
                id="age"
                name="age"
                class="form-control"
                style="background-color: #2d3748; color: #e2e8f0; border-color: #4a5568;"
                value={user().data[0].age}
              />
            </div>
          </div>
          <div class="d-flex mb-3">
            <label for="isadmin" style="width: 100px;">
              Admin:
            </label>
            <div style="flex: 1;">
              <input
                id="isadmin"
                name="isadmin"
                type="checkbox"
                class="form-check-input"
                checked={user().data[0].isadmin}
                // disabled
              />
            </div>
          </div>
          <div class="d-flex justify-content-end gap-2 mt-3">
            <button type="button" class="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" class="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </Show>
    </>
  )
  */
