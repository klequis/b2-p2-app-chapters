import {
  actionThrow,
  addUser,
  addUserThrowNoRedirect,
} from '~/client-api/query-action'
import { useSubmission } from '@solidjs/router'
import { createEffect, ErrorBoundary, Show } from 'solid-js'
import { Alert } from '~/components/alert'
import { Component } from '~/components/component/component'

import { Button } from '~/components/buttons/button'
import Label from '~/components/label'
import FormTitle from '~/components/FormTitle'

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
    <Component filename="submissions/sub-error.tsx">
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
                <Button type="button" onClick={() => sub.clear()} text="Clear"  />
                <Button type="button" onClick={async () => sub.retry()} text="Retry" />
              </Alert>
            </div>
          )}
        </Show>
        <Show when={!sub.error}>
          <div class="row justify-content-center mb-4">
            <div class="col-12 col-md-8 col-lg-6">
              <div class="card shadow-sm border-danger">
                <div class="card-body">
                  <FormTitle text="Error Submission Test" />
                  <form
                    action={addUserThrowNoRedirect}
                    method="post"
                    class="needs-validation"
                    novalidate
                  >
                    {/* Name Field */}
                    <div class="mb-4">
                      <Label for="name" text="Name" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value="Ian"
                        class="form-control"
                        placeholder="Enter name (will trigger error)"
                        required
                      />
                    </div>

                    {/* Age Field */}
                    <div class="mb-4">
                      <Label for="age" text="Age" />
                      <input
                        type="number"
                        id="age"
                        name="age"
                        value="32"
                        class="form-control"
                        placeholder="Enter age (test error handling)"
                        min="1"
                        max="120"
                        required
                      />
                    </div>

                    {/* Submit Button */}
                    <div class="d-flex justify-content-center pt-3 border-top">
                      <Button>
                        <span class="icon icon-exclamation-octagon icon-me-2"></span>
                        Submit Form (Will Error)
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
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
