import type { User } from '~/types'
import { A } from '@solidjs/router'
import { deleteUser } from '~/client-api/query-action'
import { DeleteIcon } from '~/icons/delete-icon'
import { EditIcon } from '~/icons/edit-icon'
import { ButtonIcon } from './button-icon'

export function DisplayUser(props: { user: User }) {
  return (
    <tr>
      <td>{props.user.id}</td>
      <td>{props.user.name}</td>
      <td>{props.user.age}</td>
      <td>
        <div class="btn-cell">
          <ButtonIcon color="blue" title="Edit user" size="xs">
            <EditIcon />
          </ButtonIcon>
          <form action={deleteUser.with(props.user.id)} method="post">
            <ButtonIcon type="submit" color="red" title="Delete user" size="xs">
              <DeleteIcon />
            </ButtonIcon>
          </form>
        </div>
      </td>
    </tr>
  )
}
