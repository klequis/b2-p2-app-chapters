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
    <div class="card h-100">
      <div class="card-body d-flex flex-column">
        {/* User Info Header */}
        <div class="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h5 class="card-title mb-1">
              <A 
                href={`/users/view/${props.user.id}`}
                class="text-decoration-none text-primary fw-bold"
              >
                {props.user.name}
              </A>
            </h5>
            <small class="text-muted">ID: {props.user.id}</small>
          </div>
          <div class="text-end">
            <span class={`badge ${props.user.isadmin ? 'bg-success' : 'bg-secondary'}`}>
              {props.user.isadmin ? 'Admin' : 'User'}
            </span>
          </div>
        </div>

        {/* User Details */}
        <div class="mb-3 flex-grow-1">
          <div class="d-flex align-items-center mb-2">
            <i class="bi bi-calendar-event me-2 text-muted"></i>
            <span class="text-muted">Age: <strong>{props.user.age}</strong></span>
          </div>
        </div>

        {/* Action Buttons */}
        <div class="d-flex gap-2 mt-auto">
          <A class="btn btn-outline-primary btn-sm flex-fill" href={`/users/edit/${props.user.id}`}>
            <i class="bi bi-pencil me-1"></i>Edit
          </A>
          <div class="flex-shrink-0">
            <DeleteUser id={props.user.id} />
          </div>
        </div>
      </div>
    </div>
  )
}
