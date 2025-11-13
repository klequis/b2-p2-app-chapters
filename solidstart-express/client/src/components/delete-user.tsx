import { deleteUser } from '~/client-api/query-action'
import { log } from '~/utils'
import { createEffect, Match, Switch } from 'solid-js'
import { Button} from '~/components/buttons/button'
// import { useSubmission } from '@solidjs/router'
// import { Alert } from './alert'

export function DeleteUser(props: { id: number }) {
  // createEffect(() => {
  //   log('blue', 'DeleteUser|props:', props)
  // })
  return (
    <form id="user-delete" action={deleteUser.with(props.id)} method="post">
      <Button
        type="submit"
      >
        {/* <span class="icon icon-trash">Delete</span> */}
        Delete
      </Button>
    </form>
  )
}
