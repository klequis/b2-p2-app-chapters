import { useSubmission } from '@solidjs/router'
import { addUserNoRedirect } from '~/client-api/query-action'
import { Alert } from '~/components/Alert'
import { createEffect, createSignal, Show, Switch, Match, For } from 'solid-js'
import { StateChangeHistoryCardHeader } from '~/components/submission-demo/state-change-history-card-header'
import { FormCardHeader } from '~/components/submission-demo/form-card-header'

/**
 * Advanced demonstration of useSubmission(addUserNoRedirect) with interactive features
 * This component showcases dynamic UI responses, form validation states,
 * and advanced submission tracking patterns
 */
export default function NewComponent2() {
  const sub = useSubmission(addUserNoRedirect)
  const [submissionHistory, setSubmissionHistory] = createSignal<
    Array<{
      timestamp: Date
      pending: boolean | undefined
      input: [formData: FormData] | undefined
      inputDetails: Array<{ key: string; value: string }> | null
      error: any
      result: any
    }>
  >([])
  
  // Track collapsed/expanded state for each submission
  const [collapsedSubmissions, setCollapsedSubmissions] = createSignal<Set<number>>(new Set())

  // Track the previous pending state to detect changes
  const [prevPending, setPrevPending] = createSignal<boolean | undefined>(
    undefined
  )

  createEffect(() => {
    console.log('sub.input?.[0], sub.pending:', sub.input?.[0])
    const a = sub.input?.length || 0
    console.log('sub.input?.length:', a)
    if (a > 0) {
      console.log(`sub.input[0].entries():`, sub.input?.[0].entries())
      sub.input?.[0].forEach((value, key) => {
        console.log(`Entry - ${key}: ${value.toString()}`)
      })
    }

    // Only track when sub.pending changes
    if (sub.pending !== prevPending()) {
      const timestamp = new Date()

      // Create detailed state snapshot
      const stateSnapshot = {
        timestamp,
        pending: sub.pending,
        input: sub.input,
        inputDetails: null as any,
        error: sub.error,
        result: sub.result,
      }

      // Extract FormData details if available - using your pattern
      console.log('sub.input?.[0], sub.pending:', sub.input?.[0])
      const inputLength = sub.input?.length || 0
      console.log('sub.input?.length:', inputLength)

      if (inputLength > 0 && sub.input?.[0] instanceof FormData) {
        console.log(`sub.input[0].entries():`, sub.input?.[0].entries())
        const formDataEntries: Array<{ key: string; value: string }> = []

        sub.input?.[0].forEach((value, key) => {
          console.log(`Entry - ${key}: ${value.toString()}`)
          formDataEntries.push({ key, value: value.toString() })
        })

        stateSnapshot.inputDetails = formDataEntries
        console.log('📝 Captured FormData entries:', formDataEntries)
      } else {
        console.log('⚠️ No FormData found in sub.input:', sub.input)
      }

      // Add to history only when pending state changes
      setSubmissionHistory((prev) => [...prev, stateSnapshot])

      // Update the previous pending state
      setPrevPending(sub.pending)
    }
  })

  const getGroupedSubmissions = () => {
    const history = submissionHistory()
    const submissions: Array<{
      submissionNumber: number
      startTime: Date
      transitions: typeof history
    }> = []

    let currentSubmission: {
      submissionNumber: number
      startTime: Date
      transitions: typeof history
    } | null = null
    let submissionCounter = 1

    history.forEach((event) => {
      if (event.pending === true) {
        // Start of new submission - save previous if exists
        if (currentSubmission) {
          submissions.push(currentSubmission)
        }
        // Start new submission
        currentSubmission = {
          submissionNumber: submissionCounter++,
          startTime: event.timestamp,
          transitions: [event],
        }
      } else if (event.pending === false && currentSubmission) {
        // End of current submission
        currentSubmission.transitions.push(event)
        submissions.push(currentSubmission)
        currentSubmission = null
      }
    })

    // Handle incomplete submission (still pending)
    if (currentSubmission) {
      submissions.push(currentSubmission)
    }

    return submissions.reverse() // Most recent first
  }

  const clearHistory = () => {
    setSubmissionHistory([])
    sub.clear()
  }

  const toggleSubmission = (submissionNumber: number) => {
    setCollapsedSubmissions(prev => {
      const newSet = new Set(prev)
      if (newSet.has(submissionNumber)) {
        newSet.delete(submissionNumber) // Expand
      } else {
        newSet.add(submissionNumber) // Collapse
      }
      return newSet
    })
  }

  const isSubmissionCollapsed = (submissionNumber: number) => {
    return collapsedSubmissions().has(submissionNumber)
  }

  const getFormDataPreview = () => {
    if (!sub.input || !sub.input[0]) return null

    const formData = sub.input[0]
    if (!(formData instanceof FormData)) return null

    const entries = Array.from(formData.entries())
    return entries.reduce((acc, [key, value]) => {
      acc[key] = value.toString()
      return acc
    }, {} as Record<string, string>)
  }

  return (
    <div class="container mt-4">
      <h1>useSubmission Demo #2: Advanced Patterns & Interactive Features</h1>
      <p class="text-muted">
        Dynamic UI responses, validation states, and submission tracking
      </p>

      {/* Real-time submission status bar */}
      <div class="card mb-4">
        <div class="card-body p-2">
          <div class="d-flex align-items-center justify-content-between">
            <div class="d-flex align-items-center">
              <Switch
                fallback={<span class="badge bg-secondary me-2">IDLE</span>}
              >
                <Match when={sub.pending}>
                  <span class="badge bg-warning me-2">
                    <span
                      class="spinner-border spinner-border-sm me-1"
                      role="status"
                    ></span>
                    PENDING
                  </span>
                </Match>
                <Match when={sub.result && !sub.error}>
                  <span class="badge bg-success me-2">SUCCESS</span>
                </Match>
                <Match when={sub.error}>
                  <span class="badge bg-danger me-2">ERROR</span>
                </Match>
              </Switch>

              <small class="text-muted">
                <Show when={sub.url}>
                  Action: {decodeURIComponent(sub.url!)}
                </Show>
              </small>
            </div>

            <div class="d-flex gap-2">
              <Show when={typeof sub.clear === 'function'}>
                <button
                  class="btn btn-sm btn-outline-secondary"
                  onClick={clearHistory}
                  disabled={sub.pending}
                >
                  Clear All
                </button>
              </Show>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic form with real-time feedback */}
      <div class="row">
        <div class="col-lg-8">
          <div class="card">
            <FormCardHeader />
            <div class="card-body">
              {/* Complete form with all fields */}
              <form action={addUserNoRedirect} method="post">
                <div class="mb-3">
                  <label class="form-label" for="name2">
                    Name:
                    <Switch>
                      <Match when={sub.pending}>
                        <small class="text-warning ms-2">(Submitting...)</small>
                      </Match>
                      <Match when={sub.error}>
                        <small class="text-danger ms-2">
                          (Previous submission failed)
                        </small>
                      </Match>
                      <Match when={sub.result}>
                        <small class="text-success ms-2">
                          (Previous submission succeeded)
                        </small>
                      </Match>
                    </Switch>
                  </label>
                  <input
                    class={`form-control ${sub.error ? 'is-invalid' : ''} ${
                      sub.result ? 'is-valid' : ''
                    }`}
                    type="text"
                    name="name"
                    id="name2"
                    required
                    disabled={sub.pending}
                    placeholder={
                      sub.pending ? 'Processing...' : 'Enter user name'
                    }
                  />
                  <Show when={sub.error}>
                    <div class="invalid-feedback">
                      Please correct the errors and try again.
                    </div>
                  </Show>
                </div>
                
                <div class="mb-3">
                  <label class="form-label" for="age2">Age:</label>
                  <input
                    class={`form-control ${sub.error ? 'is-invalid' : ''} ${sub.result ? 'is-valid' : ''}`}
                    type="number"
                    name="age"
                    id="age2"
                    required
                    disabled={sub.pending}
                    min="1"
                    max="120"
                  />
                </div>
                
                <div class="mb-3">
                  <div class="form-check">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="isadmin"
                      id="isadmin2"
                      disabled={sub.pending}
                    />
                    <label class="form-check-label" for="isadmin2">
                      Administrator privileges
                      <Show when={sub.pending}>
                        <small class="text-muted ms-2">(Cannot change during submission)</small>
                      </Show>
                    </label>
                  </div>
                </div>
                
                {/* Advanced button states with Switch/Match */}
                <div class="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Switch>
                    <Match when={sub.pending}>
                      <button type="button" class="btn btn-warning" disabled>
                        <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                        Submitting...
                      </button>
                    </Match>
                    <Match when={sub.error}>
                      <button type="submit" class="btn btn-danger">
                        Try Again
                      </button>
                    </Match>
                    <Match when={sub.result}>
                      <button type="submit" class="btn btn-success">
                        Add Another User
                      </button>
                    </Match>
                    <Match when={!sub.pending && !sub.error && !sub.result}>
                      <button type="submit" class="btn btn-primary">
                        Add User
                      </button>
                    </Match>
                  </Switch>
                </div>
              </form>
            </div>
          </div>
        </div>
        
        {/* Real-time submission monitoring panel */}
        <div class="col-lg-4">
          <div class="card">
            <div class="card-header bg-info text-white">
              <h4 class="mb-0">Live Monitor</h4>
            </div>
            <div class="card-body">
              {/* Current state display */}
              <div class="mb-3">
                <h6>Current State:</h6>
                <Switch fallback={
                  <div class="alert alert-light py-2">
                    <small>🔄 Idle - Ready for submission</small>
                  </div>
                }>
                  <Match when={sub.pending}>
                    <div class="alert alert-warning py-2">
                      <div class="d-flex align-items-center">
                        <div class="spinner-border spinner-border-sm me-2" role="status"></div>
                        <div>
                          <small><strong>Processing submission</strong></small>
                          <Show when={sub.input}>
                            <br />
                            <small class="text-muted">
                              FormData objects: {sub.input?.length || 0}
                            </small>
                          </Show>
                        </div>
                      </div>
                    </div>
                  </Match>
                  <Match when={sub.error}>
                    <div class="alert alert-danger py-2">
                      <small>
                        ❌ <strong>Error:</strong>{' '}
                        <span class="text-dark">{sub.error?.message || 'Submission failed'}</span>
                      </small>
                    </div>
                  </Match>
                  <Match when={sub.result}>
                    <div class="alert alert-success py-2">
                      <small>
                        ✅ <strong>Success:</strong> User created successfully
                      </small>
                    </div>
                  </Match>
                </Switch>
              </div>

              {/* Action buttons */}
              <div class="d-grid gap-2">
                <Show when={typeof sub.clear === 'function'}>
                  <button 
                    class="btn btn-sm btn-outline-secondary"
                    onClick={() => sub.clear()}
                    disabled={sub.pending}
                  >
                    Clear State
                  </button>
                </Show>
                
                <Show when={typeof sub.retry === 'function' && sub.error}>
                  <button 
                    class="btn btn-sm btn-outline-warning"
                    onClick={() => sub.retry()}
                    disabled={sub.pending}
                  >
                    Retry Last Submission
                  </button>
                </Show>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pending State Change History */}
      <div class="card mt-4">
        <div class="card-header bg-secondary text-white d-flex justify-content-between align-items-center">
          <h3 class="mb-0">Pending State Change History</h3>
          <div class="d-flex align-items-center gap-3">
            <small class="text-light">{submissionHistory().length} state transitions</small>
            <Show when={submissionHistory().length > 0}>
              <button 
                class="btn btn-sm btn-outline-light"
                onClick={clearHistory}
                title="Clear all submission history"
              >
                Clear History
              </button>
            </Show>
          </div>
        </div>
        <div class="card-body">
          <p class="text-muted mb-3">
            <strong>This tracks only when <code>sub.pending</code> changes</strong> - the critical submission lifecycle events
          </p>
          <Show
            when={submissionHistory().length > 0}
            fallback={
              <div class="text-center py-4">
                <div class="text-muted">
                  <h5>No pending state changes yet</h5>
                  <p>
                    Submit the form to see when <code>sub.pending</code>{' '}
                    transitions from <code>undefined</code> → <code>true</code>{' '}
                    → <code>false</code>
                  </p>
                </div>
              </div>
            }
          >
            <div class="timeline">
              <For each={getGroupedSubmissions()}>
                {(submission, submissionIndex) => (
                  <div class="submission-group mb-5">
                    {/* Clickable Submission Header */}
                    <div class="submission-header bg-primary bg-opacity-10 p-3 rounded-top border">
                      <button
                        class="btn btn-link text-decoration-none p-0 d-flex justify-content-between align-items-center w-100 text-start"
                        type="button"
                        onClick={() => toggleSubmission(submission.submissionNumber)}
                      >
                        <div class="d-flex align-items-center">
                          <span class="me-3">
                            <Show when={isSubmissionCollapsed(submission.submissionNumber)} fallback={
                              <span class="badge bg-success text-white">
                                ▼ Expanded
                              </span>
                            }>
                              <span class="badge bg-secondary text-white">
                                ► Collapsed
                              </span>
                            </Show>
                          </span>
                          <h4 class="mb-0 text-primary">
                            Submission #{submission.submissionNumber} [{submission.startTime.toLocaleString()}]
                          </h4>
                        </div>
                        <div class="d-flex align-items-center">
                          <small class="text-muted me-2">{submission.transitions.length} transitions</small>
                          <span class="text-primary fs-4">
                            {isSubmissionCollapsed(submission.submissionNumber) ? '►' : '▼'}
                          </span>
                        </div>
                      </button>
                    </div>

                    {/* Conditionally show transitions */}
                    <Show when={!isSubmissionCollapsed(submission.submissionNumber)}>
                      <div class="transitions-container">
                        <For each={submission.transitions.slice().reverse()}>
                          {(event, transitionIndex) => (
                            <div class="transition-item mb-3 p-3 border rounded bg-white ms-4">
                              <div class="d-flex justify-content-between align-items-start mb-3">
                                <h5 class="text-secondary mb-0">
                                  Transition #{submission.transitions.length - transitionIndex()}
                                </h5>
                                <small class="text-dark">
                                  {event.timestamp.toLocaleTimeString()}
                                </small>
                              </div>

                              <div class="row mb-3">
                                <div class="col-md-3">
                                  <h6 class="text-dark mb-2">pending changed to:</h6>
                                  <Switch>
                                    <Match when={event.pending === true}>
                                      <span class="badge bg-warning text-dark fs-6">🔄 TRUE</span>
                                    </Match>
                                    <Match when={event.pending === false}>
                                      <span class="badge bg-success text-white fs-6">✅ FALSE</span>
                                    </Match>
                                    <Match when={event.pending === undefined}>
                                      <span class="badge bg-secondary text-white fs-6">⚪ UNDEFINED</span>
                                    </Match>
                                  </Switch>
                                </div>

                                <div class="col-md-9">
                                  <h6 class="text-dark mb-2">Complete State Snapshot:</h6>
                                  <div class="bg-light p-3 rounded border">
                                    {/* Input State - Restored FormData iteration */}
                                    <div class="mb-2">
                                      <strong class="text-dark">input:</strong>
                                      <Show when={event.input === undefined} fallback={
                                        <div class="ms-3 mt-1">
                                          <div class="text-info small mb-1">
                                            Array length: {event.input?.length}, Type: {event.input?.[0]?.constructor?.name}
                                          </div>
                                          <Show when={event.pending === true && event.input && event.input.length > 0} fallback={
                                            <div class="alert alert-warning py-2">
                                              <small>
                                                No input data available
                                                <br />
                                                <strong>Debug:</strong> pending={String(event.pending)}, length={event.input?.length || 0}
                                              </small>
                                            </div>
                                          }>
                                            <div class="bg-success bg-opacity-10 p-2 rounded">
                                              <div class="text-info small mb-2">
                                                <strong>Debug:</strong> pending={String(event.pending)}, length={event.input?.length || 0}
                                              </div>
                                              <strong class="text-success small">Form entries:</strong>
                                              <div class="ms-2 mt-1">
                                                {(() => {
                                                  console.log('🔍 Display iteration - event.input:', event.input)
                                                  
                                                  const entries: Array<{key: string, value: string}> = []
                                                  if (event.input && event.input[0]) {
                                                    console.log('🔍 About to iterate entries...')
                                                    event.input[0].forEach((value, key) => {
                                                      console.log(`🔍 Display entry - ${key}: ${value}`)
                                                      entries.push({ key, value: value.toString() })
                                                    })
                                                    console.log('🔍 Final entries array:', entries)
                                                  }
                                                  
                                                  if (entries.length === 0) {
                                                    return <div class="text-warning">No entries found during iteration</div>
                                                  }
                                                  
                                                  return entries.map((entry) => (
                                                    <div class="mb-1">
                                                      <code class="text-dark fw-bold bg-light px-1">
                                                        {entry.key}
                                                      </code>
                                                      :
                                                      <code class="text-dark fw-bold bg-warning bg-opacity-25 px-1 ms-1">
                                                        "{entry.value}"
                                                      </code>
                                                    </div>
                                                  ))
                                                })()}
                                              </div>
                                            </div>
                                          </Show>
                                        </div>
                                      }>
                                        <code class="text-dark bg-light px-2 py-1 ms-2">undefined</code>
                                      </Show>
                                    </div>

                                    {/* Error State */}
                                    <div class="mb-2">
                                      <strong class="text-dark">error:</strong>
                                      <Show
                                        when={event.error}
                                        fallback={
                                          <code class="text-dark bg-light px-2 py-1 ms-2">null</code>
                                        }
                                      >
                                        <div class="bg-danger bg-opacity-10 p-2 rounded ms-2">
                                          <strong class="text-danger">
                                            {event.error?.message || 'Error occurred'}
                                          </strong>
                                        </div>
                                      </Show>
                                    </div>

                                    {/* Result State */}
                                    <div class="mb-0">
                                      <strong class="text-dark">result:</strong>
                                      <Show
                                        when={event.result}
                                        fallback={
                                          <code class="text-dark bg-light px-2 py-1 ms-2">undefined</code>
                                        }
                                      >
                                        <div class="ms-2">
                                          <Show when={event.result?.success}>
                                            <div class="bg-success bg-opacity-10 p-2 rounded">
                                              <strong class="text-success">✅ Success</strong>
                                              <pre
                                                class="text-dark small mt-1 mb-0 fw-bold"
                                                style="font-size: 0.75rem;"
                                              >
                                                {JSON.stringify(event.result.data, null, 2)}
                                              </pre>
                                            </div>
                                          </Show>
                                          <Show when={!event.result?.success}>
                                            <div class="bg-danger bg-opacity-10 p-2 rounded">
                                              <strong class="text-danger">
                                                ❌ Failed: {event.result?.errors}
                                              </strong>
                                            </div>
                                          </Show>
                                        </div>
                                      </Show>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            )}
                        </For>
                      </div>
                    </Show>
                  </div>
                )}
              </For>
            </div>
          </Show>
        </div>
      </div>
    </div>
  )
}