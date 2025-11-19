import { deleteUser } from '~/client-api/query-action'
import { log } from '~/utils'
import { createEffect, Match, Switch } from 'solid-js'

// import { useSubmission } from '@solidjs/router'
// import { Alert } from './alert'

export function DeleteUser(props: { id: number }) {
  // createEffect(() => {
  //   log('blue', 'DeleteUser|props:', props)
  // })
  return (
    <form id="user-delete" action={deleteUser.with(props.id)} method="post">
      <button type="submit" class="btn btn-red btn-md">
        {/* <span class="icon icon-trash">Delete</span> */}
        Delete
      </button>
    </form>
  )
}

// {/* <span class="icon icon-trash">Delete</span> */}
