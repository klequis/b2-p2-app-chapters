import { createAsyncStore } from '@solidjs/router'
import { createEffect, For, Match, Show, Switch } from 'solid-js'
import { getUsers } from '~/lib/api'
import type { User } from '~/types'

function SingleUser(props: { user: User }) {
  return (
    <li class="user-li">
      <span>
        {props.user.id}, {props.user.name},{' '}
        {props.user.admin ? 'is admin' : 'not admin'}
      </span>
    </li>
  )
}

//* sorted users. could make function
//* each={users()?.sort((a,b) => a.id - b.id)}
//* OR use !
//* each={users()!.sort((a,b) => a.id - b.id)}

export default function Users() {
  const users = createAsyncStore(() => getUsers())

  createEffect(() => {
    console.log('users:', users);
    //* this syntax for console.store with createAsyncStore 
    //* when it is an array
    console.log('users():', users()?.[0].name) 
  })

  return (
    <>
      <h1>Users</h1>
      <Show when={users()}>
        <Switch fallback={<div>Loading...</div>}>
          <Match when={users()?.length === 0}>No users found</Match>
          <Match when={users()?.length! > 0}>
            <ul>
              <For each={users()}>{(u) => <SingleUser user={u} />}</For>
            </ul>
          </Match>
        </Switch>
      </Show>
    </>
  )
}
