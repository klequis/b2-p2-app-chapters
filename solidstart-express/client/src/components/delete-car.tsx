import { deleteCar } from '~/client-api/query-action'
import { Button } from '~/components/buttons/button'
import { log } from '~/utils'
import { createEffect } from 'solid-js'
import { ButtonIcon } from './buttons/button-icon'

export function DeleteCar(props: { id: number }) {
  createEffect(() => {
    log('blue', 'DeleteCar|props:', props)
  })
  return (
    <form action={deleteCar.with(props.id)} method="post">
      <button class="btn-icon btn-red btn-xs" type="submit" title="Delete car" aria-label="Delete car">
        <span class="icon icon-trash"></span>
      </button>
    </form>
  )
}
