import { useSubmission } from '@solidjs/router'
import type { User } from '~/types'
import { deleteUser } from '~/client-api/query-action'
import { DeleteIcon } from '~/icons/delete-icon'
import { EditIcon } from '~/icons/edit-icon'
import { ButtonIcon } from './buttons/button-icon'
import { Link } from './link'
import { Show, createEffect, createSignal } from 'solid-js'


export function DisplayUser(props: { user: User }) {
  

  const sub = useSubmission(deleteUser)
  const [deleting, setDeleting] = createSignal(sub.pending && props.user.id === sub.input[0] as number)


  // createEffect(() => {
  //   console.log('sub.pending:', sub.pending)
  //   console.log('sub.input:', sub.input)
  //   // const y = sub.input[0].get('id')
    
  // })

  // const isDeleting = () =>  sub.pending && props.user.id === sub.input[0] as number
  
  

  return (
    //* tbody > tr
    <tr  class="border-b border-gray-200 hover:bg-gray-50">
      {/* //* tbody > tr > td */}
      <td>{props.user.id}</td>
      <td class="py-1 px-2">
        <Link href={`/users/view/${props.user.id}`} text={props.user.name} />
      </td>
      <td class="py-1 px-2">{props.user.age}</td>
      <td class="py-1 px-2">
        {/* Constrain actions column width and keep buttons compact */}
        <div class="btn-cell">
          <ButtonIcon type="button" color="blue" text="Edit user" size="xs">
            <EditIcon />
          </ButtonIcon>
          <form action={deleteUser.with(props.user.id)} method="post">
            <ButtonIcon type="submit" color="red" size="xs">
              <DeleteIcon />
            </ButtonIcon>
          </form>
          {/* <Show when={sub.pending && props.user.id === sub.input[0] as number}>
            <span class="ml-2 text-red-500 font-semibold">Deleting...</span>
          </Show> */}
          <Show when={deleting()}>
            <span class="ml-2 text-red-500 font-semibold">Deleting...</span>
          </Show>
        </div>
      </td>
    </tr>
  )
}
