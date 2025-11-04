import { addUserNoRedirect } from '~/client-api/query-action'
import { useSubmission } from '@solidjs/router'
import { createEffect, createSignal, onMount, For } from 'solid-js'
import { getTime } from '~/utils'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'
import './submissions.css'

type PendingHistoryEntry = {
  timestamp: string
  value: boolean | undefined
  isHeader?: boolean
  headerText?: string
}

export default function SubPending() {
  const sub = useSubmission(addUserNoRedirect)
  const [pendingHistory, setPendingHistory] = createSignal<PendingHistoryEntry[]>([])
  const [submitCount, setSubmitCount] = createSignal(0)
  const [lastPendingValue, setLastPendingValue] = createSignal<boolean | undefined>(undefined)
  const [currentValueChanged, setCurrentValueChanged] = createSignal(false)

  // Add form load header on mount
  onMount(() => {
    console.group('Form load')
    setPendingHistory([{
      timestamp: '',
      value: undefined,
      isHeader: true,
      headerText: 'Form load'
    }])
  })

  createEffect(() => {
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
      setPendingHistory(prev => [...prev, {
        timestamp: '',
        value: undefined,
        isHeader: true,
        headerText: `Submit ${newCount}`
      }])
    }
    
    const entry: PendingHistoryEntry = {
      timestamp,
      value
    }
    
    // Console log and add to history in same effect
    console.log(`${timestamp} sub.pending:`, value)
    setPendingHistory(prev => [...prev, entry])
    setLastPendingValue(value)
    
    // Trigger animation for current value change
    setCurrentValueChanged(true)
    setTimeout(() => setCurrentValueChanged(false), 500)
  })

  return (
    <Component>
      <Filename text="submissions/sub-pending.tsx" small />
      <div class="result-container">
      <h2 class="result-title">sub.pending History</h2>
      
      <form action={addUserNoRedirect} method="post" class="result-form">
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

      <div id="sub-pending" class="data-section debug-section">
        <h4 class="debug-heading">Current Value</h4>
        <pre class={`code-output ${currentValueChanged() ? 'value-changed' : ''}`}>
          {String(sub.pending)}
        </pre>
        
        <h4 class="console-log-heading">console.log(sub.pending) - History</h4>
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