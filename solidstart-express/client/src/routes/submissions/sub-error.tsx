import {
  actionThrow,
  addUser,
  addUserThrowNoRedirect,
} from '~/client-api/query-action'
import { useSubmission } from '@solidjs/router'
import { createEffect, ErrorBoundary } from 'solid-js'
import './submissions.css'
import { Alert } from '~/components/Alert'

export default function SubResult() {
  const sub = useSubmission(addUserThrowNoRedirect)
  createEffect(() => {
    // if (sub.result) {
      //* sub.result
      console.log('sub.result:', sub.result)
      console.log('sub.error:', JSON.stringify(sub.error?.message, null, 2))
    // }
  })
  return (
    <div class="result-container">
      {/* <ErrorBoundary fallback={(err) => (
        <Alert mode="danger">
          <h2>ErrorBoundary caught an error:</h2>
          <p>{err.message}</p>
        </Alert>
      )}> */}
        <h2 class="result-title">sub.error</h2>
        <Alert mode="success">
          <h2>I got it to work!</h2>
        </Alert>
        <h2>And then</h2>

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
          <button class="submit-button">Submit Form</button>
        </form>

        <div id="sub-result" class="data-section">
          <h3 class="section-heading">console.log(sub.error)</h3>
          <pre class="code-output">
            {sub.error ? JSON.stringify(sub.error?.message, null, 2) : 'undefined'}
          </pre>
        </div>
      {/* </ErrorBoundary> */}
    </div>
  )
}
