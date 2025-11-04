import { useSubmission } from '@solidjs/router'
import { addUser } from '~/client-api/query-action'
import { Alert } from '~/components/alert'
import { createEffect } from 'solid-js'
// import { log } from '~/utils'
import { logSubmission } from '~/utils/log-submission'
import { logSubmissionProxy } from '~/utils/log-submission-proxy'
import { logSubmissionInput } from '~/utils/log-submission-input'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'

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

const log = console.log

export default function AddUser() {
  const sub = useSubmission(addUser)

  createEffect(() => {
    log('NEW')
    // logSubmission('AddUser sub', sub)
    log('sub', sub)

    // Use the utility function to log comprehensive proxy analysis
    logSubmissionProxy(sub, 'AddUser Sub Proxy')

    // When pending is true, analyze the input array in detail
    if (sub.pending === true && sub.input) {
      log('\n🔍 PENDING SUBMISSION - ANALYZING INPUT ARRAY')
      logSubmissionInput(sub.input, 'AddUser Pending Input')
    }
  })
  return (
    <Component>
      <Filename text="users/add.tsx" small />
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
          <label class="form-label" for="age">
            Age:
          </label>
          <input
            class="form-control-sm"
            type="number"
            name="age"
            id="age"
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
          />
        </div>

        <Button type="submit" variant="primary">Add User</Button>
      </form>
    </Component>
  )
}
