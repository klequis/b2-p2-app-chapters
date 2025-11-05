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
import Button from '~/components/button'
import Label from '~/components/label'
import FormTitle from '~/components/FormTitle'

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
            <div class="row justify-content-center">
              <div class="col-12 col-md-8 col-lg-6">
                <div class="card shadow-sm">
                  <div class="card-body">
                    <FormTitle text="Edit User" />
                    <p class="text-muted text-center mb-4">
                      User: {JSON.stringify(user().data[0])}
                    </p>
                    <form
                      action={updateUser}
                      method={'post'}
                      class="needs-validation"
                      novalidate
                    >
                      {/* Name Field */}
                      <div class="mb-4">
                        <Label for="name" text="Full Name" />
                        <input
                          class="form-control"
                          type="text"
                          name="name"
                          id="name"
                          placeholder="Enter user's first and last name"
                          value={user().data[0].name}
                          required
                        />
                      </div>

                      {/* Age Field */}
                      <div class="mb-4">
                        <Label for="age" text="Age (1-120 years)" />
                        <input
                          type="hidden"
                          name="id"
                          value={user().data[0].id}
                        />
                        <input
                          class="form-control"
                          type="number"
                          name="age"
                          id="age"
                          placeholder="Enter age"
                          min="1"
                          max="120"
                          value={user().data[0].age ?? ''}
                          required
                        />
                      </div>

                      {/* Admin Checkbox */}
                      <div class="mb-4">
                        <div class="form-check">
                          <input
                            class="form-check-input"
                            type="checkbox"
                            name="isadmin"
                            id="isadmin"
                            checked={user().data[0].isadmin}
                          />
                          <Label
                            for="isadmin"
                            check
                            text="Grant administrative access to this user"
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <div class="d-flex justify-content-end gap-2 pt-3 border-top">
                        <Button
                          type="button"
                          variant="outline-secondary"
                          onClick={() => window.history.back()}
                        >
                          <i class="bi bi-arrow-left me-2"></i>
                          Cancel
                        </Button>
                        <Button type="submit" variant="primary">
                          <i class="bi bi-pencil me-2"></i>
                          Update User
                        </Button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </Match>
        </Switch>
      </Show>

      {/* <Show when={user().error} fallback={null}>
        <p class="text-danger">Error: {user().error}</p>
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
            <Label for="id" text="ID:" class="form-label-fixed" />
            <div class="form-input-container">
              <span>{user().data[0].id}</span>
            </div>
          </div>
          <div class="d-flex mb-3">
            <Label for="name" text="Name:" class="form-label-fixed" />
            <div class="form-input-container">
              <input
                id="name"
                name="name"
                class="form-control"
                value={user().data[0].name}
              />
            </div>
          </div>
          <div class="d-flex mb-3">
            <Label for="age" text="Age:" class="form-label-fixed" />
            <div class="form-input-container">
              <input
                id="age"
                name="age"
                type="number"
                class="form-control"
                value={user().data[0].age}
              />
            </div>
          </div>
          <div class="d-flex mb-3">
            <Label for="isadmin" text="Is Admin:" class="form-label-fixed" />
            <div class="form-input-container">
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
                        <Button type="button" variant="secondary">
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Update User
            </Button>
          </div>
        </form>
      </Show>
    </>
  )
  */
