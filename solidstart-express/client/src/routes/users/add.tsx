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
import Label from '~/components/label'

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
      
      {/* Page Header */}
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h1 class="mb-0">Add User</h1>
      </div>

      {/* Form Card */}
      <div class="card">
        <div class="card-body">
          <Alert />
          
          <form action={addUser} method={'post'} class="needs-validation" novalidate>
            {/* Name Field */}
            <div class="mb-4">
              <Label for="name" text="Full Name" />
              <input
                class="form-control"
                type="text"
                name="name"
                id="name"
                placeholder="Enter user's first and last name"
                required
              />
            </div>

            {/* Age Field */}
            <div class="mb-4">
              <Label for="age" text="Age (1-120 years)" />
              <input
                class="form-control"
                type="number"
                name="age"
                id="age"
                placeholder="Enter age"
                min="1"
                max="120"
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
                />
                <Label for="isadmin" check text="Grant administrative access to this user" />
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
              <Button type="submit" variant="success">
                <i class="bi bi-person-plus me-2"></i>
                Add User
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Component>
  )
}
