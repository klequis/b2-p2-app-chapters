import { createAsync, createAsyncStore } from '@solidjs/router'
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



export default function Users() {
  const uAsync = createAsyncStore(() => getUsers())
  const uAsyncStore = createAsyncStore(() => getUsers())

  createEffect(() => {
    // for createAsync
    console.group('createAsync')
    console.log('users:', uAsync) // () => resource()
    console.log('users():', uAsync()) // [{}]
    console.groupEnd()
  })
  createEffect(() => {
    // for createAsyncStore
    console.group('createAsyncStore')
    console.log('users:', uAsyncStore) // () => resource()
    console.log('users():', uAsyncStore()) // Proxy(Array)
    // These two are different syntaxes to get the latest value
    console.log('users()?.[0]:', uAsyncStore()?.[0])
    console.log('users.latest', uAsyncStore.latest?.[0])
    console.groupEnd()
  })

  return (
    <>
      <h1>Users</h1>
      <Show when={uAsync()}>
        <Switch fallback={<div>Loading...</div>}>
          <Match when={uAsync()?.length === 0}>No users found</Match>
          <Match when={uAsync()?.length! > 0}>
            <ul>
              <For each={uAsync()}>{(u) => <SingleUser user={u} />}</For>
            </ul>
          </Match>
        </Switch>
      </Show>
      <Show when={uAsyncStore()}>
        <Switch fallback={<div>Loading...</div>}>
          <Match when={uAsyncStore()?.length === 0}>No users found</Match>
          <Match when={uAsyncStore()?.length! > 0}>
            <ul>
              <For each={uAsyncStore()}>{(u) => <SingleUser user={u} />}</For>
            </ul>
          </Match>
        </Switch>
      </Show>
    </>
  )
}
