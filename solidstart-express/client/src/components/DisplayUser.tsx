import type { User } from '~/types'
import { A } from '@solidjs/router'
import { DeleteUser } from '~/components/DeleteUser'
// import { logFn, log } from '~/utils'



export function DisplayUser(props: { user: User }) {
  // logFn('blue', '<DisplayUser>')
  // log('blue', '<DisplayUser>', { user: props.user })
  // log('blue', '<DisplayUser> props.user.id:', props.user)
  // log('blue', '<DisplayUser> props.user.id:', props.user.id)
  return (
    <li class="user-li">
      {props.user.id},
      <A href={`/users/view/${props.user.id}`}>{props.user.name}</A>,{' '}
      {props.user.isAdmin ? 'is admin' : 'not admin'}
      {/* <A class="btn btn-primary" href={`/users/edit/${props.user.id}`}> */}
      <A class="btn btn-primary" href={`/users/edit/${props.user.id}`}>
        Edit
      </A>
      <DeleteUser id={props.user.id} />
    </li>
  )
}
