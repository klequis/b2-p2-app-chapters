import { useSubmission } from '@solidjs/router'
import { addUser } from '~/client-api/query-action'
import { Alert } from '~/components/Alert'
import { createEffect } from 'solid-js'
import { log } from '~/utils'
import { logSubmission } from '~/utils/logSubmission'

/*
  //* userSubmission props
    - readonly input: undefined;
    - readonly result: undefined;
    - readonly error: undefined;
    - readonly pending: undefined;
    - readonly url: undefined;
    - clear: () => void;
    - retry: () => void;
*/

export default function AddUser() {
  const sub = useSubmission(addUser)
  
  createEffect(() => {
    // console.group('<AddUser>')
    // log('blue', 'sub:', sub)
    // console.table({ sub, input: sub.input, result: sub.result, error: sub.error, pending: sub.pending, url: sub.url })
    // console.groupEnd()
    logSubmission('AddUser sub', sub)
  })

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
