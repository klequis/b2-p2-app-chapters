import {
  actionThrow,
  addUser,
  addUserThrowNoRedirect,
} from '~/client-api/query-action'
import { useSubmission } from '@solidjs/router'
import { createEffect, ErrorBoundary, Show } from 'solid-js'
import './submissions.css'
import { Alert } from '~/components/alert'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'

export default function SubResult() {
  const sub = useSubmission(addUserThrowNoRedirect)
  createEffect(() => {
    console.log('sub.input.length:', sub.input?.length)
    console.log('sub:', sub)
    console.log('sub.input:', sub.input)
    console.log('sub.input[0]:', sub.input?.[0])
    console.log('**sub.error:', sub.error)
    console.log('**sub.retry:', sub.retry)
    console.log('**sub.retry():', sub.retry())
    console.log('sub.result:', sub.result)
    
    // console.log('sub.error:', JSON.stringify(sub.error?.message, null, 2))
  })
  return (
    <Component>
      <Filename text="submissions/sub-error.tsx" small />
      <div class="result-container">
      {/* <ErrorBoundary fallback={(err) => (
        <Alert mode="danger">
          <h2>ErrorBoundary caught an error:</h2>
          <p>{err.message}</p>
        </Alert>
      )}> */}
              <h4 class="console-log-heading">console.log(sub.result)</h4>
      <Alert mode="success">
        <h2>I got it to work!</h2>
      </Alert>
      <h2>And then</h2>

      <Show when={sub.error}>
        {(error) => (
          <div>
            <Alert mode="danger">
              <p>Error: {sub.error.message}</p>
              <Button variant="secondary" class="me-2" onClick={() => sub.clear()}>Clear</Button>
              <Button variant="warning" onClick={async () => sub.retry()}>Retry</Button>
            </Alert>
          </div>
        )}
      </Show>
      <Show when={!sub.error}>
        <form action={addUserThrowNoRedirect} method="post" class="result-form">
          <div class="form-group">
            <label for="name" class="form-label">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value="Ian"
              class="form-input"
            />
          </div>
          <div class="form-group">
            <label for="age" class="form-label">
              Age
            </label>
            <input
              type="number"
              id="age"
              name="age"
              value="32"
              class="form-input"
            />
          </div>
          <Button variant="primary">Submit Form</Button>
        </form>
      </Show>

      <div id="sub-result" class="data-section debug-section">
        <h4 class="console-log-heading">console.log(sub.error)</h4>
        <pre class="code-output">
          {sub.error
            ? JSON.stringify(sub.error?.message, null, 2)
            : 'undefined'}
        </pre>
      </div>
      {/* </ErrorBoundary> */}
    </div>
    </Component>
  )
}
