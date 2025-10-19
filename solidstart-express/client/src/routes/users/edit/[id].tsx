import { Show } from 'solid-js'
import { createAsync, useParams, useSubmission } from '@solidjs/router'
import type { User } from '~/types'
import { getUsers, updateUser } from '~/lib/api'

//TODO: Preload
// export const route = {
//   preload(props: { id: string }) {
//     return getUsers(props.id)
//   },
// }

export default function User() {
  const params = useParams()
  // make this an if user || []
  const user = createAsync(() => getUsers(params.id), {
    //* setting a typed initial value simplifies the syntax
    //* in the JSX in the rturn statement.
    //TODO: If you have time, explain
    //TODO: what it would be if you din't set the initial value
    //TODO: maybe show what it would be if the return type were simplier
    initialValue: { success: true, data: [] as User[], error: null },
  })

  const sub = useSubmission(updateUser)
  

  return (
      <>
        <h2 class="mb-4">Edit User</h2>
        {/* <Show when={sub.result}>
          <Show when={sub.result}
        </Show> */}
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
          <form action={updateUser} method='post'>
            <input type="hidden" name="id" value={user().data[0].id} />
            <div class="d-flex mb-3">
              <label for="id" style="width: 100px;">
                ID:
              </label>
              <div style="flex: 1;">
                <label
                >{user().data[0].id}</label>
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
}

/*
return (
    <div>
      <h2>User Detail</h2>
      <Show when={user().data.length > 0} fallback={<p>Loading...</p>}>
        <div>
          <p>
            <strong>ID:</strong> {user().data[0].id}
          </p>
          <p>
            <strong>Name:</strong> {user().data[0].name}
          </p>
          <p>
            <strong>Admin:</strong> {user().data[0].isadmin ? 'Yes' : 'No'}
          </p>
          <p>
            <strong>Default:</strong> {user().data[0].default ? 'Yes' : 'No'}
          </p>
        </div>
      </Show>
    </div>
  )
*/
