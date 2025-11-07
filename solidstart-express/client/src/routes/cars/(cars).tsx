import {
  A,
  createAsyncStore,
  useNavigate,
  RouteDefinition,
} from '@solidjs/router'
import { createEffect, For, Match, Switch, Suspense } from 'solid-js'
import type { Car } from '~/types'
import { getCars, resetCars } from '~/client-api/query-action'
import { log, logFn } from '~/utils'
// import Fatal from '~/components/fatal'
import { DisplayCar } from '../../components/display-car'
import { Alert } from '~/components/alert'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import { PageTitle } from '~/components/page-title'
//
import { NewTry } from '~/components/new-try'

export const route = {
  preload() {
    getCars()
  },
} satisfies RouteDefinition

export default function Cars() {
  const cars = createAsyncStore(() => getCars(), {
    initialValue: { success: true, data: [] as Car[], error: null },
  })
  const navigate = useNavigate()
  //* for use debugging useSubmission
  // log('blue', '1. cars.data.length:', cars()?.data?.length)

  return (
    <>
      <NewTry filename="cars/(cars).tsx" collapsible defaultCollapsed={true}>
        <PageTitle text="Cars" />
        <form action={resetCars} method="post">
          <button type="submit" class="btn btn-sm btn-outline-secondary mb-3">
            <span class="icon icon-arrows-rotate icon-me-2"></span>
            Reset Cars
          </button>
        </form>
        <Suspense fallback={<Alert>Loading cars...</Alert>}>
          <Switch
            fallback={
              <Alert mode="danger">
                <h2>Switch fallback: Case not covered by switch</h2>
              </Alert>
            }
          >
            <Match when={!cars().success}>
              <Alert mode="danger">
                <h2>`cars.success === false`</h2>
                <p>{cars().error?.message}</p>
                <p>Tip: {cars().error?.tip}</p>
              </Alert>
            </Match>
            <Match when={cars().data.length === 0}>
              <Alert mode="info">
                <h2>No cars found</h2>
              </Alert>
            </Match>
            <Match when={cars().data.length > 0}>
              <For each={cars().data}>{(c: Car) => <DisplayCar car={c} />}</For>
            </Match>
          </Switch>
        </Suspense>
      </NewTry>
      <Component
        filename="cars/(cars).tsx"
        collapsible
        defaultCollapsed={false}
      >
        <PageTitle text="Cars" />
        <form action={resetCars} method="post">
          <button type="submit" class="btn btn-sm btn-outline-secondary mb-3">
            <span class="icon icon-arrows-rotate icon-me-2"></span>
            Reset Cars
          </button>
        </form>
        <Suspense fallback={<Alert>Loading cars...</Alert>}>
          <Switch
            fallback={
              <Alert mode="danger">
                <h2>Switch fallback: Case not covered by switch</h2>
              </Alert>
            }
          >
            <Match when={!cars().success}>
              <Alert mode="danger">
                <h2>`cars.success === false`</h2>
                <p>{cars().error?.message}</p>
                <p>Tip: {cars().error?.tip}</p>
              </Alert>
            </Match>
            <Match when={cars().data.length === 0}>
              <Alert mode="info">
                <h2>No cars found</h2>
              </Alert>
            </Match>
            <Match when={cars().data.length > 0}>
              <For each={cars().data}>{(c: Car) => <DisplayCar car={c} />}</For>
            </Match>
          </Switch>
        </Suspense>
      </Component>
    </>
  )
}
