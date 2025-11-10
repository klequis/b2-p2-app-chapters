import { deleteCar } from '~/client-api/query-action'
import { Button} from './me.button'
import { log } from "~/utils"
import { createEffect } from "solid-js"

export function DeleteCar(props: {id: number}) {
  createEffect(() => {
    log('blue', 'DeleteCar|props:', props)
  })
  return (
    <form action={deleteCar.with(props.id)} method="post">
      <Button 
        type="submit" 
         
        size="sm"
        title={`Delete car ${props.id}`}
      >
        <span class="icon icon-trash"></span>
      </Button>
    </form>
  )
}