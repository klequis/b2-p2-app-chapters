import { A, createAsyncStore, useNavigate, RouteDefinition } from '@solidjs/router'
import { createEffect, For, Match, Switch, Suspense } from 'solid-js'
import type { Car } from '~/types'
import { getCars } from '~/client-api/query-action'
import { log, logFn } from '~/utils'
// import Fatal from '~/components/Fatal'
import { DisplayCar } from '../../components/DisplayCar'
import { Alert } from '~/components/Alert'

export const route = {
  preload() {
    getCars()
  },
} satisfies RouteDefinition

//? Sorting
//? -------
//* sorted cars. could make function
//* each={cars()?.sort((a,b) => a.id - b.id)}
//* OR use !
//* each={cars()!.sort((a,b) => a.id - b.id)}

//? Use of "!" non-null assertion operator
//? --------------------------------------
// const contactsLength = () => contacts()?.length || 0;
// https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#non-null-assertion-operator-postfix-
//* `cars()?.length! > 0` the `!` is well protected
//*  by <Show when={cars()}> and we can safely use
//*  the non-null assertion operator `!` to tell TypeScript
//*  that `cars()?.length` will not be null or undefined.

//! const cars: AccessorWithLatest<Error | Car[] | undefined>

export default function Cars() {
  const cars = createAsyncStore(() => getCars(), {
    //* setting a typed initial value simplifies the syntax
    //* in the JSX in the rturn statement.
    //TODO: If you have time, explain
    //TODO: what it would be if you din't set the initial value
    //TODO: maybe show what it would be if the return type were simplier
    initialValue: { success: true, data: [] as Car[], error: null },
  })
  const navigate = useNavigate()
  //* for use debugging useSubmission
  // log('blue', '1. cars.data.length:', cars()?.data?.length)

  return (
    <>
      <h1>Cars</h1>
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
            <For each={cars().data}>
              {(c: Car) => <DisplayCar car={c} />}
            </For>
          </Match>
        </Switch>
      </Suspense>
      <button onClick={() => navigate('/cars/add')}>Add Car</button>
    </>
  )
}
