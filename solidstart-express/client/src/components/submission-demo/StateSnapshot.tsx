import { Show } from 'solid-js'

interface StateSnapshotProps {
  pending?: boolean
  input?: any[]
  error?: { message?: string } | null
  result?: { success?: boolean; data?: any; errors?: string } | null
}

export default function StateSnapshot(props: StateSnapshotProps) {
  return (
    <div class="col-md-9">
      <h6 class="text-dark mb-2">State Snapshot:</h6>
      <div class="bg-light p-3 rounded border">
        {/* Input State - Restored FormData iteration */}
        <div class="mb-2">
          <strong class="text-dark">input:</strong>
          <Show when={props.input === undefined} fallback={
            <div class="ms-3 mt-1">
              <div class="text-info small mb-1">
                Array length: {props.input?.length}, Type: {props.input?.[0]?.constructor?.name}
              </div>
              <Show when={props.pending === true && props.input && props.input.length > 0} fallback={
                <div class="alert alert-warning py-2">
                  <small>
                    No input data available
                    <br />
                    <strong>Debug:</strong> pending={String(props.pending)}, length={props.input?.length || 0}
                  </small>
                </div>
              }>
                <div class="bg-success bg-opacity-10 p-2 rounded">
                  <div class="text-info small mb-2">
                    <strong>Debug:</strong> pending={String(props.pending)}, length={props.input?.length || 0}
                  </div>
                  <strong class="text-success small">Form entries:</strong>
                  <div class="ms-2 mt-1">
                    {(() => {
                      console.log('🔍 Display iteration - props.input:', props.input)
                      
                      const entries: Array<{key: string, value: string}> = []
                      if (props.input && props.input[0]) {
                        console.log('🔍 About to iterate entries...')
                        props.input[0].forEach((value: any, key: string) => {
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
            when={props.error}
            fallback={
              <code class="text-dark bg-light px-2 py-1 ms-2">null</code>
            }
          >
            <div class="bg-danger bg-opacity-10 p-2 rounded ms-2">
              <strong class="text-danger">
                {props.error?.message || 'Error occurred'}
              </strong>
            </div>
          </Show>
        </div>

        {/* Result State */}
        <div class="mb-0">
          <strong class="text-dark">result:</strong>
          <Show
            when={props.result}
            fallback={
              <code class="text-dark bg-light px-2 py-1 ms-2">undefined</code>
            }
          >
            <div class="ms-2">
              <Show when={props.result?.success}>
                <div class="bg-success bg-opacity-10 p-2 rounded">
                  <strong class="text-success">✅ Success</strong>
                  <pre
                    class="text-dark small mt-1 mb-0 fw-bold"
                    style="font-size: 0.75rem;"
                  >
                    {JSON.stringify(props.result?.data, null, 2)}
                  </pre>
                </div>
              </Show>
              <Show when={!props.result?.success}>
                <div class="bg-danger bg-opacity-10 p-2 rounded">
                  <strong class="text-danger">
                    ❌ Failed: {props.result?.errors}
                  </strong>
                </div>
              </Show>
            </div>
          </Show>
        </div>
      </div>
    </div>
  )
}