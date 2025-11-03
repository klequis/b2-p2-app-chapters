import type { User } from '~/types'
import { A } from '@solidjs/router'
import { DeleteUser } from '~/components/delete-user'
// import { logFn, log } from '~/utils'

export function DisplayUser(props: { user: User }) {
  // console.group('<DisplayUser>')
  // log('blue', '', { user: props.user })
  // log('blue', 'props.user.id:', props.user)
  // log('blue', 'props.user.id:', props.user.id)
  // console.groupEnd()
  return (
    <li class="user-li">
      {props.user.id},

      <A href={`/users/view/${props.user.id}`}>{props.user.name}</A>,{' '}
      {props.user.age},{' '}
      {props.user.isadmin ? 'is admin' : 'not admin'}
      
      <A class="btn btn-primary" href={`/users/edit/${props.user.id}`}>
        Edit
      </A>
      
      <DeleteUser id={props.user.id} />
    </li>
  )
}
