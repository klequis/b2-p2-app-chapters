import { deleteUser } from '~/client-api/query-action'
import { log } from '~/utils'
import { deleteCar } from '~/client-api/query-action'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'

//! just say we already have one and go to delete-user.tsx

export function DotWith(props: { id: number }) {
  // createEffect(() => {
  //   log('blue', 'DeleteUser|props:', props)
  // })
  return (
    <Component filename="actions/dot-with.tsx">
      <Filename text="actions/dot-with.tsx"/>
            <form action={deleteCar.with(1)} method="post">
        <Button type="submit" variant="primary" size="sm">
          Delete Car 1
        </Button>
      </form>
    </Component>
  )
}
