import { A, createAsyncStore, RouteDefinition } from '@solidjs/router'
import type { ParentComponent, FlowComponent, ParentProps } from 'solid-js'
import {
  createEffect,
  For,
  Match,
  Show,
  Switch,
  Suspense,
  ErrorBoundary,
} from 'solid-js'
import { throwQueryTryCatchReturn } from '~/client-api/handle-error'
import { log, logFn } from '~/utils'
import { DisplayUser } from '~/components/display-user'
import { Alert } from '~/components/alert'
import { User } from '~/types'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'

export default function QueryTryThrowCatchReturn() {
  const users = createAsyncStore(() => throwQueryTryCatchReturn(), {
    initialValue: { success: true, data: [] as User[], error: null },
  })

  return (
    <Component>
      <Filename text="errors/query-try-throw-catch-return.tsx" small />
      <h1>query&gt;try&gt;throw&gt;catch&gt;return</h1>
      <Suspense
        fallback={
          <h2 style={{ color: 'green' }}>Suspense: Loading users...</h2>
        }
      >
        <ErrorBoundary
          fallback={(err) => (
            <Alert>ErrorBoundary: Error occurred</Alert>
          )}
        >
          <Show when={users().error}>
            <div>
              <p>{users().error?.message}</p>
            </div>
          </Show>
          <Switch
            fallback={<h2 style={{ color: 'red' }}>Switch: No users found</h2>}
          >
            <Match when={users().data.length > 0}>
              <ul>
                <For each={users()?.data}>
                  {(u) => {
                    logFn('blue', '<For users()>')
                    log('blue', 'users().data:', users().data)
                    log('blue', 'u', u)
                    return <DisplayUser user={u} />
                  }}
                </For>
              </ul>
            </Match>
          </Switch>
        </ErrorBoundary>
      </Suspense>
    </Component>
  )
}
