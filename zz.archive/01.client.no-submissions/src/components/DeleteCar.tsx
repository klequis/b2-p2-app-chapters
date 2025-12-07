import { deleteCar } from "~/client-api/query-action"
import { log } from "~/utils"
import { createEffect } from "solid-js"

export function DeleteCar(props: {id: number}) {
  createEffect(() => {
    log('blue', 'DeleteCar|props:', props)
  })
  return (
    <form action={deleteCar.with(props.id)} method="post">
      <button type="submit" class="btn btn-primary btn-sm">
        Delete
      </button>
    </form>
  )
}