import { useSubmission } from '@solidjs/router'
import { addUser } from '~/client-api/query-action'
import { Alert } from '~/components/Alert'

export default function AddUser() {
  const sub = useSubmission(addUser)

  return (
    <>
      <h2>Add User</h2>
      <Alert />
      <form action={addUser} method={'post'}>
        <div class="mb-3">
          <label class="form-label" for="name">
            Name:
          </label>
          <input
            class="form-control-sm"
            type="text"
            name="name"
            id="name"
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
            value="true"
          />
        </div>

        <button type="submit">Add User</button>
      </form>
    </>
  )
}
