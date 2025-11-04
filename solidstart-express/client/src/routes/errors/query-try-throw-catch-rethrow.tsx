import { A, createAsyncStore, RouteDefinition } from '@solidjs/router'
import {
  createEffect,
  For,
  Match,
  Show,
  Switch,
  Suspense,
  ErrorBoundary,
} from 'solid-js'
import { throwQueryTryCatchRethrow } from '~/client-api/handle-error'
import { log, logFn } from '~/utils'
import { DisplayUser } from '~/components/display-user'
import { User } from '~/types'
import { Alert } from "~/components/alert";
import { Component } from "~/components/component";
import { Filename } from "~/components/filename";


export default function QueryTryThrowCatchRethrow() {
  const users = createAsyncStore(() => throwQueryTryCatchRethrow(), {
    initialValue: { success: true, data: [] as User[], error: null },
  })

  return (
    <Component>
      <Filename text="errors/query-try-throw-catch-rethrow.tsx" small />
      <h1>query&gt;try&gt;throw&gt;catch&gt;rethrow</h1>
      <p>
        This route tests throwing an error, catching it, and rethrowing it from
        the query function.
      </p>

      <Suspense
        fallback={
          <h2 style={{ color: 'green' }}>Suspense: Loading users...</h2>
        }
      >
        <ErrorBoundary
          fallback={(err) => (
            <div style={{ color: 'red' }}>
              <h2>ErrorBoundary: Error loading users</h2>
              <p>{(err as Error).message}</p>
            </div>
          )}
        >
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
