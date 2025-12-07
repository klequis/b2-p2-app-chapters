import { deleteUser } from "~/client-api/query-action"
import { log } from "~/utils"
import { createEffect } from "solid-js"

export function DeleteUser(props: {id: number}) {
  // createEffect(() => {
  //   log('blue', 'DeleteUser|props:', props)
  // })
  return (
    <form action={deleteUser.with(props.id)} method="post">
      <button type="submit" class="btn btn-primary btn-sm">
        Delete
      </button>
    </form>
  )
}
