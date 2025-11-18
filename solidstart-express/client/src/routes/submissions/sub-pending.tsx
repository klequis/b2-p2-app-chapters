import { addUserNoRedirect } from '~/client-api/query-action'
import { useSubmission } from '@solidjs/router'
import { createEffect, createSignal, onMount, For } from 'solid-js'
import { getTime } from '~/utils'
import { Component } from '~/components/component/component'

import { Button } from '~/components/buttons/button'
import Label from '~/components/label'
import FormTitle from '~/components/FormTitle'

type PendingHistoryEntry = {
  timestamp: string
  value: boolean | undefined
  isHeader?: boolean
  headerText?: string
}

export default function SubPending() {
  const sub = useSubmission(addUserNoRedirect)
  const [pendingHistory, setPendingHistory] = createSignal<
    PendingHistoryEntry[]
  >([])
  const [submitCount, setSubmitCount] = createSignal(0)
  const [lastPendingValue, setLastPendingValue] = createSignal<
    boolean | undefined
  >(undefined)
  const [currentValueChanged, setCurrentValueChanged] = createSignal(false)

  // Add form load header on mount
  onMount(() => {
    console.group('Form load')
    setPendingHistory([
      {
        timestamp: '',
        value: undefined,
        isHeader: true,
        headerText: 'Form load',
      },
    ])
  })

  createEffect(() => {
    console.log('Effect triggered for sub.pending change')
    const timestamp = getTime()
    const value = sub.pending
    const previousValue = lastPendingValue()

    // Only proceed if the value actually changed (but allow first run when previousValue is undefined)
    if (value === previousValue && previousValue !== undefined) return

    // Track when pending changes from false/undefined to true (new submission)
    // Create the Submit group BEFORE logging the true value
    if (value === true && previousValue !== true) {
      const newCount = submitCount() + 1
      setSubmitCount(newCount)

      // End previous group and start new submit group
      console.groupEnd()
      console.group(`Submit ${newCount}`)

      // Add submit header
      setPendingHistory((prev) => [
        ...prev,
        {
          timestamp: '',
          value: undefined,
          isHeader: true,
          headerText: `Submit ${newCount}`,
        },
      ])
    }

    const entry: PendingHistoryEntry = {
      timestamp,
      value,
    }

    // Console log and add to history in same effect
    console.log(`${timestamp} sub.pending:`, value)
    setPendingHistory((prev) => [...prev, entry])
    setLastPendingValue(value)

    // Trigger animation for current value change
    setCurrentValueChanged(true)
    setTimeout(() => setCurrentValueChanged(false), 500)
  })

  return (
    <Component filename="submissions/sub-pending.tsx" isRouteRoot={true} title="submissions>sub-pending">
      <div class="result-container">
        <h2 class="result-title">sub.pending History</h2>

        <div class="row justify-content-center mb-4">
          <div class="col-12 col-md-8 col-lg-6">
            <div class="card shadow-sm border-info">
              <div class="card-body">
                <FormTitle text="Pending Submission Test" />
                <form
                  action={addUserNoRedirect}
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
                      placeholder="Enter name (track pending state)"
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
                      placeholder="Enter age (monitor progress)"
                      min="1"
                      max="120"
                      required
                    />
                  </div>
                  {/* Submit Button */}
                  <div class="d-flex justify-content-center pt-3 border-top">
                    <Button type="submit" text="Submit Form" />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div id="sub-pending" class="data-section debug-section">
          <h4 class="debug-heading">Current Value</h4>
          <pre
            class={`code-output ${
              currentValueChanged() ? 'value-changed' : ''
            }`}
          >
            {String(sub.pending)}
          </pre>

          <h4 class="console-log-heading">
            console.log(sub.pending) - History
          </h4>
          <pre class="code-output">
            <For each={pendingHistory()}>
              {(entry) =>
                entry.isHeader
                  ? entry.headerText + '\n'
                  : `${entry.timestamp} sub.pending: ${String(entry.value)}\n`
              }
            </For>
          </pre>
        </div>
      </div>
    </Component>
  )
}
