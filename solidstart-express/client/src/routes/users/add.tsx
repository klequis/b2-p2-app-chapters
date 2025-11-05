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
import { PageTitle } from '~/components/page-title'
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
      
      <PageTitle text="Add User" />

      {/* Form Card */}
      <div class="bg-white shadow-md rounded-lg border border-gray-200">
        <div class="p-6">
          <Alert />
          
          <form action={addUser} method={'post'} novalidate>
            {/* Name Field */}
            <div class="mb-6">
              <Label for="name" text="Full Name" />
              <input
                class="form-input"
                type="text"
                name="name"
                id="name"
                placeholder="Enter user's first and last name"
                required
              />
            </div>

            {/* Age Field */}
            <div class="mb-6">
              <Label for="age" text="Age (1-120 years)" />
              <input
                class="form-input"
                type="number"
                name="age"
                id="age"
                placeholder="Enter age"
                min="1"
                max="120"
                required
              />
            </div>

            {/* Submit Button */}
            <div class="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <Button 
                type="button" 
                variant="outline-secondary"
                onClick={() => window.history.back()}
              >
                <span class="icon icon-arrow-left icon-me-2"></span>
                Cancel
              </Button>
              <Button type="submit" variant="success">
                <span class="icon icon-person-plus icon-me-2"></span>
                Add User
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Component>
  )
}
