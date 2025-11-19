import { useSubmission } from '@solidjs/router'
import type { User } from '~/types'
import { deleteUser } from '~/client-api/query-action'
import { DeleteIcon } from '~/icons/delete-icon'
import { Link } from './link'
import { Show, createEffect, createSignal } from 'solid-js'
import Trash2 from 'lucide-solid/icons/trash-2'
import Pencil from 'lucide-solid/icons/pencil'

{/* <Trash2 /> */}
export function DisplayUser(props: { user: User }) {
  const sub = useSubmission(deleteUser)
  const [deleting, setDeleting] = createSignal(
    sub.pending && props.user.id === (sub.input[0] as number)
  )

  // createEffect(() => {
  //   console.log('sub.pending:', sub.pending)
  //   console.log('sub.input:', sub.input)
  //   // const y = sub.input[0].get('id')

  // })

  // const isDeleting = () =>  sub.pending && props.user.id === sub.input[0] as number

  return (
    //* tbody > tr
    <tr class="border-b border-gray-200 hover:bg-gray-50">
      {/* //* tbody > tr > td */}
      <td>{props.user.id}</td>
      <td class="py-1 px-2">
        <Link href={`/users/view/${props.user.id}`} text={props.user.name} />
      </td>
      <td class="py-1 px-2">{props.user.age}</td>
      <td class="py-1 px-2">
        {/* Constrain actions column width and keep buttons compact */}
        <div class="btn-cell">
          <button
            class="btn-icon btn-blue btn-xs"
            title="Edit user"
            aria-label="Edit user"
          >
            <Pencil />
          </button>
          <form action={deleteUser.with(props.user.id)} method="post">
            
            <button
              // class="btn-icon btn-red btn-xs"
              type="submit"
              title="Delete user"
              aria-label="Delete user"
            >
              {/* <DeleteIcon /> */}
              {/* "Hello" */}
              {/* <Camera color="red" size={48} /> */}
              {/* style="width: 1em; height: 1em"  */}
              <Trash2 class="lucide-icon" color="red"/>
            </button>
          </form>

          <Show when={deleting()}>
            <span class="ml-2 text-red-500 font-semibold">Deleting...</span>
          </Show>
        </div>
      </td>
    </tr>
  )
}
