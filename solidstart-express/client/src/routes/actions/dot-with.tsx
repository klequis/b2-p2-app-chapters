import { deleteUser } from '~/client-api/query-action'
import { log } from '~/utils'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'

//! just say we already have one and go to delete-user.tsx

export function DotWith(props: { id: number }) {
  // createEffect(() => {
  //   log('blue', 'DeleteUser|props:', props)
  // })
  return (
    <Component>
      <Filename text="actions/dot-with.tsx" small />
      <form action={deleteUser.with(props.id)} method="post">
        <button type="submit" class="btn btn-primary btn-sm">
          Delete
        </button>
      </form>
    </Component>
  )
}
