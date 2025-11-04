import { createEffect, ErrorBoundary, Show, Suspense } from 'solid-js'
import { useSubmission } from '@solidjs/router'
import { actionTryThrowCatchRethrow } from '~/client-api/handle-error'

// import { logSubmission } from '~/utils/log-submission'
import { Alert } from '~/components/alert'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'

//* Result
//* Error in terminal
//* No response in browser
export default function ActionTryThrowCatchRethrow() {
  const sub = useSubmission(actionTryThrowCatchRethrow)
  createEffect(() => {
    console.log('sub', sub.input?.[0])
    console.log('sub.error', sub.error)
  })

  return (
    <Component>
      <Filename text="errors/action-try-throw-catch-rethrow.tsx" small />
      <ErrorBoundary fallback={(err) => <Alert>Error occurred in component</Alert>}>
        <Suspense
          fallback={<h2 style="background-color: red ">Getting Contact</h2>}
        >
          <h1>action&gt;try&gt;throw&gt;catch&gt;rethrow</h1>
          <h2>Throw an error from action</h2>
          <form
            class="bg-red"
            action={actionTryThrowCatchRethrow}
            method={'post'}
          >
            <label for="name">Name:</label>
            <input type="text" name="name" id="name" required />

            <label for="isadmin">Is admin</label>
            <input type="checkbox" name="isadmin" id="isadmin" value="true" />

            <button type="submit">Add User (Try-Catch-Rethrow)</button>
          </form>
          <Show when={sub.error}>
            <div class="bg-red">
              <Alert mode="danger">
                <h2>Error occurred during submission.</h2>
                <p>{sub.error?.message}</p>
              </Alert>
            </div>
          </Show>
          <Show when={sub.error === undefined}>
            <Alert mode="danger">
              <h2>sub.error is undefined</h2>
            </Alert>
          </Show>
          <Show when={sub.pending}>
            <div class="bg-blue">
              <h1>Pending</h1>
              <h2>input: {sub.input?.[0].toString()}</h2>
            </div>
          </Show>

          <Show when={sub.input?.[0].get('name')}>
            {(name) => <div>Optimistic: {name() as string}</div>}
          </Show>
          
        </Suspense>
      </ErrorBoundary>
    </Component>
  )
}
