import type { User } from '~/types'
import { A } from '@solidjs/router'
import { deleteUser } from '~/client-api/query-action'
import { DeleteIcon } from '~/icons/delete-icon'
import { EditIcon } from '~/icons/edit-icon'
import { ButtonIcon } from './button-icon'
import { Link } from './link'

export function DisplayUser(props: { user: User }) {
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
          <ButtonIcon color="blue" text="Edit user" size="xs">
            <EditIcon />
          </ButtonIcon>
          <form action={deleteUser.with(props.user.id)} method="post">
            <ButtonIcon type="submit" color="red" size="xs">
              <DeleteIcon />
            </ButtonIcon>
          </form>
        </div>
      </td>
    </tr>
  )
}
