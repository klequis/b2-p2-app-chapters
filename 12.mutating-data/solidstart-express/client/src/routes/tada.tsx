import { createAsync } from '@solidjs/router'
import { Show } from 'solid-js'
import { getTada } from '~/lib/api'

export default function Tada() {
  const tada = createAsync(() => getTada())
  return (
    <>
      <h1>Tada</h1>
      <Show when={tada()}>
        <div>{tada()}</div>
      </Show>
    </>
  )
}
