import { useSubmission } from '@solidjs/router'
import { addUserNoRedirect } from '~/client-api/query-action'
import { Alert } from '~/components/Alert'
import { createEffect, Show, Switch, Match, For } from 'solid-js'

/**
 * Comprehensive demonstration of useSubmission(addUserNoRedirect) patterns
 * This component showcases all possible submission states and UI patterns
 * using Switch/Match for primary state handling
 */
export default function NewComponent1() {
  const sub = useSubmission(addUserNoRedirect)

  createEffect(() => {
    console.log('NewComponent1 - Submission state:', {
      pending: sub.pending,
      result: sub.result,
      error: sub.error,
      input: sub.input,
      url: sub.url
    })
  })

  return (
    <div class="container mt-4">
      <h1>useSubmission Demo #1: Complete State Management</h1>
      <p class="text-muted">Demonstrates all submission states using Switch/Match patterns</p>
      
      {/* Primary submission state handling with Switch/Match */}
      <div class="card mb-4">
        <div class="card-header bg-primary text-white">
          <h3 class="mb-0">Primary Submission State (Switch/Match)</h3>
        </div>
        <div class="card-body">
          <Switch fallback={
            <Alert mode="info">
              <strong>Idle State:</strong> Ready to submit. No pending, result, or error.
            </Alert>
          }>
            <Match when={sub.pending}>
              <Alert mode="warning">
                <div class="d-flex align-items-center">
                  <div class="spinner-border spinner-border-sm me-2" role="status">
                    <span class="visually-hidden">Loading...</span>
                  </div>
                  <div>
                    <strong>Submitting...</strong>
                    <Show when={sub.input}>
                      <div class="mt-2">
                        <small class="text-muted">Processing form data:</small>
                        <ul class="mt-1 mb-0">
                          <For each={sub.input}>
                            {(formData, index) => (
                              <li>
                                <small>FormData object #{index() + 1}</small>
                                <Show when={formData instanceof FormData}>
                                  <ul>
                                    <For each={Array.from(formData.entries())}>
                                      {(entry) => (
                                        <li><code>{entry[0]}: {entry[1].toString()}</code></li>
                                      )}
                                    </For>
                                  </ul>
                                </Show>
                              </li>
                            )}
                          </For>
                        </ul>
                      </div>
                    </Show>
                  </div>
                </div>
              </Alert>
            </Match>
            
            <Match when={sub.result && !sub.error}>
              <Alert mode="success">
                <strong>Success!</strong> User added successfully.
                <Show when={sub.result}>
                  <div class="mt-2">
                    <small class="text-muted">Result:</small>
                    <pre class="mt-1"><code>{JSON.stringify(sub.result, null, 2)}</code></pre>
                  </div>
                </Show>
              </Alert>
            </Match>
            
            <Match when={sub.error}>
              <Alert mode="danger">
                <strong>Error occurred!</strong>
                <div class="mt-2">
                  <p class="mb-1">Message: {sub.error?.message || 'Unknown error'}</p>
                  <Show when={sub.error?.stack}>
                    <details>
                      <summary>Stack trace</summary>
                      <pre class="mt-2"><code>{sub.error?.stack}</code></pre>
                    </details>
                  </Show>
                </div>
              </Alert>
            </Match>
          </Switch>
        </div>
      </div>

      {/* Secondary submission details using Show components */}
      <div class="card mb-4">
        <div class="card-header bg-info text-white">
          <h3 class="mb-0">Submission Details (Show Components)</h3>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-6">
              <Show when={sub.url} fallback={
                <div class="alert alert-secondary">No URL available</div>
              }>
                <div class="alert alert-info">
                  <strong>Action URL:</strong> <code>{decodeURIComponent(sub.url!)}</code>
                </div>
              </Show>
            </div>
            
            <div class="col-md-6">
              <Show when={sub.input && sub.input.length > 0} fallback={
                <div class="alert alert-secondary">No input data</div>
              }>
                <div class="alert alert-info">
                  <strong>Input Count:</strong> {sub.input?.length || 0} items
                </div>
              </Show>
            </div>
          </div>
        </div>
      </div>

      {/* Nested Switch/Match for complex state combinations */}
      <div class="card mb-4">
        <div class="card-header bg-warning text-dark">
          <h3 class="mb-0">Complex State Combinations (Nested Switch/Match)</h3>
        </div>
        <div class="card-body">
          <Switch>
            <Match when={sub.pending && sub.input}>
              <Switch>
                <Match when={sub.input && sub.input.length > 1}>
                  <Alert mode="warning">
                    Multiple submissions detected! Processing {sub.input?.length} requests.
                  </Alert>
                </Match>
                <Match when={sub.input && sub.input.length === 1}>
                  <Alert mode="info">
                    Single submission in progress...
                  </Alert>
                </Match>
                <Match when={sub.input && sub.input.length === 0}>
                  <Alert mode="danger">
                    Warning: Pending with empty input array!
                  </Alert>
                </Match>
              </Switch>
            </Match>
            
            <Match when={!sub.pending && (sub.result || sub.error)}>
              <Switch>
                <Match when={sub.result && !sub.error}>
                  <div class="alert alert-success">
                    ✅ Submission completed successfully
                  </div>
                </Match>
                <Match when={sub.error && !sub.result}>
                  <div class="alert alert-danger">
                    ❌ Submission failed with error
                  </div>
                </Match>
                <Match when={sub.result && sub.error}>
                  <div class="alert alert-warning">
                    ⚠️ Unusual state: Both result and error present
                  </div>
                </Match>
              </Switch>
            </Match>
            
            <Match when={!sub.pending && !sub.result && !sub.error}>
              <div class="alert alert-light">
                🔄 Ready for new submission
              </div>
            </Match>
          </Switch>
        </div>
      </div>

      {/* Form with submission controls */}
      <div class="card mb-4">
        <div class="card-header bg-success text-white">
          <h3 class="mb-0">Add User Form</h3>
        </div>
        <div class="card-body">
          <form action={addUserNoRedirect} method="post">
            <div class="row">
              <div class="col-md-6">
                <div class="mb-3">
                  <label class="form-label" for="name1">Name:</label>
                  <input
                    class="form-control"
                    type="text"
                    name="name"
                    id="name1"
                    required
                    disabled={sub.pending}
                  />
                </div>
              </div>
              <div class="col-md-6">
                <div class="mb-3">
                  <label class="form-label" for="age1">Age:</label>
                  <input
                    class="form-control"
                    type="number"
                    name="age"
                    id="age1"
                    required
                    disabled={sub.pending}
                  />
                </div>
              </div>
            </div>
            
            <div class="mb-3">
              <div class="form-check">
                <input
                  class="form-check-input"
                  type="checkbox"
                  name="isadmin"
                  id="isadmin1"
                  disabled={sub.pending}
                />
                <label class="form-check-label" for="isadmin1">
                  Is Admin
                </label>
              </div>
            </div>
            
            <div class="d-flex gap-2">
              <button 
                type="submit" 
                class="btn btn-primary"
                disabled={sub.pending}
              >
                <Show when={sub.pending} fallback="Add User">
                  <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                  Adding...
                </Show>
              </button>
              
              <Show when={sub.clear}>
                <button 
                  type="button" 
                  class="btn btn-secondary"
                  onClick={() => sub.clear()}
                  disabled={sub.pending}
                >
                  Clear
                </button>
              </Show>
              
              <Show when={typeof sub.retry === 'function' && sub.error}>
                <button 
                  type="button" 
                  class="btn btn-warning"
                  onClick={() => sub.retry()}
                  disabled={sub.pending}
                >
                  Retry
                </button>
              </Show>
            </div>
          </form>
        </div>
      </div>

      {/* Debug information */}
      <div class="card">
        <div class="card-header bg-dark text-white">
          <h3 class="mb-0">Debug Information</h3>
        </div>
        <div class="card-body">
          <pre class="bg-light p-3 rounded">
            <code>
{JSON.stringify({
  pending: sub.pending,
  hasResult: !!sub.result,
  hasError: !!sub.error,
  hasInput: !!sub.input,
  inputLength: sub.input?.length,
  url: sub.url ? decodeURIComponent(sub.url) : null,
  hasClear: typeof sub.clear === 'function',
  hasRetry: typeof sub.retry === 'function'
}, null, 2)}
            </code>
          </pre>
        </div>
      </div>
    </div>
  )
}