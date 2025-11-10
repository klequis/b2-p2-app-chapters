import type { User } from '~/types'
import { A } from '@solidjs/router'
import { deleteUser } from '~/client-api/query-action'
import { DeleteIcon } from '~/icons/delete-icon'
import { EditIcon } from '~/icons/edit-icon'
import { ButtonIcon } from './button-icon'

export function DisplayUser(props: { user: User }) {
  return (
    <tr class="table-row">
      <td class="table-cell">{props.user.id}</td>
      <td class="table-cell">
        <A href={`/users/view/${props.user.id}`} class="link-primary">
          {props.user.name}
        </A>
      </td>
      <td class="table-cell">{props.user.age}</td>
      <td class="table-cell">
        <div class="action-buttons">
          <A href={`/users/edit/${props.user.id}`}>
            <ButtonIcon color="blue" title="Edit user">
              <EditIcon />
            </ButtonIcon>
          </A>
          <form action={deleteUser.with(props.user.id)} method="post" class="inline">
            <ButtonIcon type="submit" color="red" title="Delete user">
              <DeleteIcon />
            </ButtonIcon>
          </form>
        </div>
      </td>
    </tr>
  )
  // console.group('<DisplayUser>')
  // log('blue', '', { user: props.user })
  // log('blue', 'props.user.id:', props.user)
  // log('blue', 'props.user.id:', props.user.id)
  // console.groupEnd()

  // d-flex align-items-center gap-3
  // return (
  //   <div
  //     // class="d-flex border border-white-700" /*class="d-flex align-items-center justify-content-between"*/
  //     style={{ display: 'flex', 'align-items': 'stretch', border: '1px solid white', 'margin-bottom': `500px`}}
  //   >
  //     <div id="user-id" class="text-red-800 px-2 border border-red-800">
  //       id: {props.user.id}
  //     </div>
  //     <div id="user-name">
  //       <A
  //         href={`/users/view/${props.user.id}`}
  //         class="text-green-800 px-2 border border-green-800"
  //       >
  //         {props.user.name}
  //       </A>
  //     </div>
  //     <div id="user-age" class="text-blue-800 px-2 border border-blue-800">
  //       Age: {props.user.age}
  //     </div>
  //     <div id="user-edit">
  //       <A
  //         class="btn btn-outline-primary btn-sm"
  //         href={`/users/edit/${props.user.id}`}
  //       >
  //         <span class="icon icon-pencil">Edit</span>
  //       </A>
  //     </div>
  //     {/* <div id="user-form" style={{ border: '1px solid purple'}}> */}
  //       <form action={deleteUser.with(props.id)} method="post">
  //         <button style={{ border: '1px solid red', color: 'red', 'font-size': '0.8rem' }} type="submit">
  //           {/* <span class="icon icon-trash">Delete</span> */}
  //           Delete
  //         </button>
  //       </form>
  //     {/* </div> */}
  //     {/* <DeleteUser id={props.user.id} /> */}
  //   </div>
  // )
}
