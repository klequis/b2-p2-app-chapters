import { useSubmission } from '@solidjs/router'
import { addUser } from '~/client-api/query-action'
import { Alert } from '~/components/Alert'
import { createEffect } from 'solid-js'
// import { log } from '~/utils'
import { logSubmission } from '~/utils/logSubmission'
import { logSubmissionProxy } from '~/utils/logSubmissionProxy'
import { logSubmissionInput } from '~/utils/logSubmissionInput'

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
    log("NEW")
    // logSubmission('AddUser sub', sub)
    log('sub', sub)
    
    // Use the utility function to log comprehensive proxy analysis
    logSubmissionProxy(sub, 'AddUser Sub Proxy')
    
    // When pending is true, analyze the input array in detail
    if (sub.pending === true && sub.input) {
      log('\n🔍 PENDING SUBMISSION - ANALYZING INPUT ARRAY')
      logSubmissionInput(sub.input, 'AddUser Pending Input')
    }
    
    // log("sub.pending", sub.pending);
    // log("sub.result", sub.result); //* string || undefined
    // log('sub.input', sub.input) //* FormData || undefined
    // log('sub.input.length', sub.input?.length)
    // log('sub.input?.entries():', sub.input?.[0].entries()) // URLSearchParms Iterator {}
    // log('prototype', sub.input?.[0] !== undefined && Object.getPrototypeOf(sub.input?.[0]))
    // log(sub.input?.[0].forEach((value, key) => console.log({ key, value })))
    // log(sub.input?.[0].get("name"))
    // log(sub.input?.[0].getAll("name"))


    //
    // log('sub.input?.entries().toArray():', sub.input?.[0].entries().toArray()) // URLSearchParms Iterator {}
    // log("sub.input", sub.input?.[0].get("name"));
    // log("sub.error", sub.error?.message)
  })

  // createEffect(() => {
  //   log('blue', 'AddUser|sub:', 'CREATE EFFECT')
  //   log('blue', 'sub:', sub.input)
  //   log('blue', 'sub.pending:', sub.pending)
  //   // console.group('<AddUser>')
  //   // log('blue', 'sub:', sub)
  //   // console.table({ sub, input: sub.input, result: sub.result, error: sub.error, pending: sub.pending, url: sub.url })
  //   // console.groupEnd()
  //   // logSubmission('AddUser sub', sub)
  // })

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

        <button type="submit">Add User</button>
      </form>
    </>
  )
}
