import { createEffect, Show, Suspense } from 'solid-js'
import { useSubmission } from '@solidjs/router'
import { actionTryThrowCatchRethrow } from '~/client-api/handle-error'

import { logSubmission } from '~/utils/logSubmission'
import { Alert } from '~/components/Alert'

//* Result
//* Error in terminal
//* No response in browser
export default function ActionTryThrowCatchRethrow() {
  const sub = useSubmission(actionTryThrowCatchRethrow)
  createEffect(() => {
    logSubmission('<ActionTryThrowCatchRethrow>', sub)
  })

  return (
    <Suspense
      fallback={<h2 style="background-color: red ">Getting Contact</h2>}
    >
      <h1>action&gt;try&gt;throw&gt;catch&gt;rethrow</h1>
      <Show when={sub.pending}>
        <div class="bg-blue">
          <h1>Pending</h1>
          {/* <h2>input: {sub.input?.[0].get("name")}</h2> */}
          {/* <h2>input: {sub.input?.[0]}</h2> */}
          <h2>input: {sub.input?.[0].toString()}</h2>
        </div>
      </Show>
      <Show when={sub.error}>
        <div class="bg-red">
          <h1>Error {sub.error?.message}</h1>
        </div>
      </Show>
      <Show when={sub.input?.[0].get('name')}>
        {(name) => <div>Optimistic: {name() as string}</div>}
      </Show>
      <form class="bg-red" action={actionTryThrowCatchRethrow} method={'post'}>
        <label for="name">Name:</label>
        <input type="text" name="name" id="name" required />

        <label for="isadmin">Is admin</label>
        <input type="checkbox" name="isadmin" id="isadmin" value="true" />

        <button type="submit">Add User (Try-Catch-Rethrow)</button>
      </form>
    </Suspense>
  )
}
