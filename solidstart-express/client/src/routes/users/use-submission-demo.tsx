import { useSubmission } from '@solidjs/router'
import { addUserNoRedirect } from '~/client-api/query-action'
import { createEffect, createSignal, Show, Switch, Match, For } from 'solid-js'
import StateSnapshot from '~/components/submission-demo/state-snapshot'
import { Component } from '~/components/component/component'

import { PageTitle } from '~/components/page-title'
import { Button } from '~/components/buttons/button'
import Label from '../../components/label'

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
  const [collapsedSubmissions, setCollapsedSubmissions] = createSignal<
    Set<number>
  >(new Set())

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
    setCollapsedSubmissions((prev) => {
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
    <Component
      filename="users/use-submission-demo.tsx"
      isRouteRoot={true}
      title="useSubmission Demo #2"
    >
      <PageTitle text="useSubmission Demo #2: Advanced Patterns & Interactive Features" />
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
                <Button
                  size="sm"
                  text="Clear All"
                  type="button"
                  onClick={clearHistory}
                  //TODO: need to add disabed state to button
                  // disabled={sub.pending}
                />
              </Show>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic form with real-time feedback */}
      <div class="row">
        <div class="col-lg-8">
          <div class="card">
            <div class="card-body">
              {/* Complete form with all fields */}
              <form action={addUserNoRedirect} method="post">
                <div class="mb-4">
                  <Label for="name2" text="Name:" />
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

                <div class="mb-4">
                  <Label for="age2" text="Age:" />
                  <input
                    class={`form-control ${sub.error ? 'is-invalid' : ''} ${
                      sub.result ? 'is-valid' : ''
                    }`}
                    type="number"
                    name="age"
                    id="age2"
                    required
                    disabled={sub.pending}
                    min="1"
                    max="120"
                  />
                </div>

                {/* Advanced button states with Switch/Match */}
                <div class="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Switch>
                    <Match when={sub.pending}>
                      <Button
                        type="button"
                        text="Submitting..."
                        // disabled
                      />
                    </Match>
                    <Match when={sub.error}>
                      <Button type="submit" text="Try Again" />
                    </Match>
                    <Match when={sub.result}>
                      <Button type="submit" text="Add Another User" />
                    </Match>
                    <Match when={true}>
                      <Button type="submit" text="Add User" />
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
                <Switch
                  fallback={
                    <div class="alert alert-light py-2">
                      <small>🔄 Idle - Ready for submission</small>
                    </div>
                  }
                >
                  <Match when={sub.pending}>
                    <div class="alert alert-warning py-2">
                      <div class="d-flex align-items-center">
                        <div
                          class="spinner-border spinner-border-sm me-2"
                          role="status"
                        ></div>
                        <div>
                          <small>
                            <strong>Processing submission</strong>
                          </small>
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
                        <span class="text-dark">
                          {sub.error?.message || 'Submission failed'}
                        </span>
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
                  <Button
                    type="button"
                    text="Clear State"
                    size="sm"
                    onClick={() => sub.clear()}
                    // disabled={sub.pending}
                  />
                </Show>

                <Show when={typeof sub.retry === 'function' && sub.error}>
                  <Button
                    type="button"
                    text="Retry Last Submission"
                    size="sm"
                    onClick={() => sub.retry()}
                    // disabled={sub.pending}
                  />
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
            <small class="text-light">
              {submissionHistory().length} state transitions
            </small>
            <Show when={submissionHistory().length > 0}>
              <Button
                type="button"
                text="Clear History"
                size="sm"
                onClick={clearHistory}
                //TODO what was this for?
                // title="Clear all submission history"
              />
            </Show>
          </div>
        </div>
        <div class="card-body">
          <p class="text-muted mb-3">
            <strong>
              This tracks only when <code>sub.pending</code> changes
            </strong>{' '}
            - the critical submission lifecycle events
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
                        class="text-decoration-none p-0 d-flex justify-content-between align-items-center w-100 text-start"
                        type="button"
                        onClick={() =>
                          toggleSubmission(submission.submissionNumber)
                        }
                      >
                        <div class="d-flex align-items-center">
                          <span class="me-3">
                            <Show
                              when={isSubmissionCollapsed(
                                submission.submissionNumber
                              )}
                              fallback={
                                <span class="badge bg-success text-white">
                                  ▼ Expanded
                                </span>
                              }
                            >
                              <span class="badge bg-secondary text-white">
                                ► Collapsed
                              </span>
                            </Show>
                          </span>
                          <h4 class="mb-0 text-primary">
                            Submission #{submission.submissionNumber} [
                            {submission.startTime.toLocaleString()}]
                          </h4>
                        </div>
                        <div class="d-flex align-items-center">
                          <small class="text-muted me-2">
                            {submission.transitions.length} transitions
                          </small>
                          <span class="text-primary fs-4">
                            {isSubmissionCollapsed(submission.submissionNumber)
                              ? '►'
                              : '▼'}
                          </span>
                        </div>
                      </button>
                    </div>

                    {/* Conditionally show transitions */}
                    <Show
                      when={!isSubmissionCollapsed(submission.submissionNumber)}
                    >
                      <div class="transitions-container">
                        <For each={submission.transitions.slice().reverse()}>
                          {(event, transitionIndex) => (
                            <div class="transition-item mb-3 p-3 border rounded bg-white ms-4">
                              <div class="d-flex justify-content-between align-items-start mb-3">
                                <h5 class="text-secondary mb-0">
                                  Transition #
                                  {submission.transitions.length -
                                    transitionIndex()}
                                </h5>
                                <small class="text-dark">
                                  {event.timestamp.toLocaleTimeString()}
                                </small>
                              </div>

                              <div class="row mb-3">
                                <div class="col-md-3">
                                  <h6 class="text-dark mb-2">
                                    pending changed to:
                                  </h6>
                                  <Switch>
                                    <Match when={event.pending === true}>
                                      <span class="badge bg-warning text-dark fs-6">
                                        🔄 TRUE
                                      </span>
                                    </Match>
                                    <Match when={event.pending === false}>
                                      <span class="badge bg-success text-white fs-6">
                                        ✅ FALSE
                                      </span>
                                    </Match>
                                    <Match when={event.pending === undefined}>
                                      <span class="badge bg-secondary text-white fs-6">
                                        ⚪ UNDEFINED
                                      </span>
                                    </Match>
                                  </Switch>
                                </div>

                                <StateSnapshot
                                  pending={event.pending}
                                  input={event.input}
                                  error={event.error}
                                  result={event.result}
                                />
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
    </Component>
  )
}
