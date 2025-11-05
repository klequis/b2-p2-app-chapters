import type { User } from '~/types'
import { A } from '@solidjs/router'
import { DeleteUser } from '~/components/delete-user'
import Button from './button'
// import { logFn, log } from '~/utils'

export function DisplayUser(props: { user: User }) {
  // console.group('<DisplayUser>')
  // log('blue', '', { user: props.user })
  // log('blue', 'props.user.id:', props.user)
  // log('blue', 'props.user.id:', props.user.id)
  // console.groupEnd()
  return (
    <div class="card">
      <div class="card-body py-2">
        <div class="d-flex align-items-center justify-content-between">
          {/* Left: User Info - All in one line */}
          <div class="d-flex align-items-center gap-3">
            {/* User ID */}
            <span class="text-muted small">ID: {props.user.id}</span>
            
            {/* User Name */}
            <A 
              href={`/users/view/${props.user.id}`}
              class="text-decoration-none text-primary fw-bold"
            >
              {props.user.name}
            </A>
            
            {/* Age */}
            <span class="text-muted">
              Age: {props.user.age}
            </span>
          </div>

          {/* Right: Action Buttons */}
          <div class="d-flex align-items-center gap-2">
            <A class="btn btn-outline-primary btn-sm" href={`/users/edit/${props.user.id}`}>
              <span class="icon icon-pencil"></span>
            </A>
            <DeleteUser id={props.user.id} />
          </div>
        </div>
      </div>
    </div>
  )
}
