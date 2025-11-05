import { createEffect, ErrorBoundary, Show, Suspense } from 'solid-js'
import { useSubmission } from '@solidjs/router'
import { actionTryThrowCatchRethrow } from '~/client-api/handle-error'

// import { logSubmission } from '~/utils/log-submission'
import { Alert } from '~/components/alert'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'
import Label from '~/components/label'
import FormTitle from '~/components/FormTitle'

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
          fallback={<h2 class="bg-danger text-white p-2">Getting Contact</h2>}
        >
          <div class="row justify-content-center mb-4">
            <div class="col-12 col-md-8 col-lg-6">
              <div class="card shadow-sm border-warning">
                <div class="card-body">
                  <FormTitle text="Try-Catch-Rethrow Test" />
                  <form
                    action={actionTryThrowCatchRethrow}
                    method={'post'}
                    class="needs-validation"
                    novalidate
                  >
                    {/* Name Field */}
                    <div class="mb-4">
                      <Label for="name" text="Name" />
                      <input 
                        class="form-control" 
                        type="text" 
                        name="name" 
                        id="name" 
                        placeholder="Enter name (test try-catch-rethrow)"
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
                          value="true" 
                        />
                        <Label for="isadmin" check text="Is admin" />
                        </div>
                      </div>                    {/* Submit Button */}
                    <div class="d-flex justify-content-center pt-3 border-top">
                      <Button type="submit" variant="warning">
                        <i class="bi bi-arrow-repeat me-2"></i>
                        Test Try-Catch-Rethrow
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
          <Show when={sub.error}>
            <div class="bg-red">
              <Alert mode="danger">
                <h3>Error occurred during submission.</h3>
                <p>{sub.error?.message}</p>
              </Alert>
            </div>
          </Show>
          <Show when={sub.error === undefined}>
            <Alert mode="danger">
              <h3>sub.error is undefined</h3>
            </Alert>
          </Show>
          <Show when={sub.pending}>
            <div class="bg-blue">
              <h2>Pending</h2>
              <h3>input: {sub.input?.[0].toString()}</h3>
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
