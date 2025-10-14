import { createAsync, createAsyncStore } from '@solidjs/router'
import { createEffect, For, Match, Show, Switch } from 'solid-js'
import {
  getObject,
  getString,
  getNumber,
  getObjectArray,
  getStringArray,
  getNull,
  getBoolean,
} from '~/lib/api'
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
//* -------------------------------------
//? getUsers()
//* returns a Promise<User[]>
//* It will always be an array
//* -------------------------------------
//? .latest
//* data.latest returns the last value received and will not trigger Suspense
//* or transitions; if no value has been returned yet, data.latest will act
//* the same as data().
//* This can be useful if you want to show the out-of-date data while
//* the new data is loading.
//! .latest isn't useful unless you have already loaded the data once and
//! are performing an update. When the update is in progress, .latest
//! will have the last fetched value.
//* -------------------------------------

export default function Users() {
  // const uAsyncStore = createAsyncStore(() => getUsers())

  const _String = createAsync(() => getString())
  const _Number = createAsync(() => getNumber())
  const _Object = createAsync(() => getObject())

  // AccessorWithLatest<object[] | undefined>
  const _ObjectArray = createAsync(() => getObjectArray())
  
  const _StringArray = createAsync(() => getStringArray())
  const _Boolean = createAsync(() => getBoolean())
  const _Null = createAsync(() => getNull())

  // const _String = createAsyncStore(() => getString())
  // const _Number = createAsyncStore(() => getNumber())
  // const _Object = createAsyncStore(() => getObject())
  // const _ObjectArray = createAsyncStore(() => getObjectArray())
  // const _StringArray = createAsyncStore(() => getStringArray())
  // const _Boolean = createAsyncStore(() => getBoolean())
  // const _Null = createAsyncStore(() => getNull())

  createEffect(() => {
    print('_string', _String)
    print('_number', _Number)
    print('_boolean', _Boolean)
    print('_null', _Null)
    print('_object', _Object)
    print('_stringArray', _StringArray)
    print('_objectArray', _ObjectArray)
  })
  //

  function print(name: string, res: any) {
    console.group(name)
    // console.log(`${name}:`, res)
    console.log(`${name}():`, res())
    // console.log(`typeof ${name}():`, typeof res())
    // console.log(`${name}.latest:`, res.latest)
    console.groupEnd()
  }

  return (
    <>
      
      <section>
        <h2>
          <code>string</code>
        </h2>
        <Show
          when={_String()}
          fallback={
            <p>
              Loading <code>string</code>...
            </p>
          }
        >
          <p>{_String()}</p>
        </Show>
        <h2>
          <code>number</code>
        </h2>
        <Show
          when={_Number()}
          fallback={
            <p>
              Loading <code>number</code>...
            </p>
          }
        >
          <p>{_Number()}</p>
        </Show>
        <h2>
          <code>boolean</code>
        </h2>
        <Show
          when={_Boolean() !== undefined}
          fallback={
            <p>
              Loading <code>boolean</code>...
            </p>
          }
        >
          <p>{_Boolean() ? 'true' : 'false'}</p>
        </Show>
        <h2>
          <code>null</code>
        </h2>
        <Show
          when={_Null() === null}
          fallback={
            <p>
              Loading <code>null</code>...
            </p>
          }
        >
          <p>{String(_Null())}</p>
        </Show>
        <h2>
          <code>object</code>
        </h2>
        <Show
          when={_Object()}
          fallback={
            <p>
              Loading <code>object</code>...
            </p>
          }
        >
          <pre>{JSON.stringify(_Object(), null, 2)}</pre>
        </Show>
        <h2>
          <code>string[]</code>
        </h2>
        <Show
          when={_StringArray()}
          fallback={
            <p>
              Loading <code>string[]</code>...
            </p>
          }
        >
          <For each={_StringArray()}>{(item) => <p>{item}</p>}</For>
        </Show>
        <h2>
          <code>object[]</code>
        </h2>
        <Show
          when={_ObjectArray()}
          fallback={
            <p>
              Loading <code>object[]</code>...
            </p>
          }
        >
          <For each={_ObjectArray()}>
            {(item) => (<pre>{JSON.stringify(item, null, 2)}</pre>)}
          </For>
          <For each={_ObjectArray() as User[]}>
            {(props) =>
              // using the User type here to show that the objects can be
              // treated as Users
              <li class="user-li">
                <span>
                  {props.id}, {props.name},{' '}
                  {props.admin ? 'is admin' : 'not admin'}
                </span>
              </li>
            }
          </For>
        </Show>
      </section>
    </>
  )
}

// createEffect(() => {
//   for createAsyncStore
//   console.group('createAsyncStore')
//   console.log('users:', uAsyncStore) // () => resource()
//   console.log('users():', uAsyncStore()) // Proxy(Array)
//   These two are different syntaxes to get the latest value
//   console.log('users()?.[0]:', uAsyncStore()?.[0])
//   console.log('users.latest', uAsyncStore.latest?.[0])
//   console.groupEnd()
//   print('createAsyncStore', uAsyncStore)
// })
// createEffect(() => {
//   // for createAsync
//   // console.group('_ObjectArray')
//   // console.log('users:', _ObjectArray) // () => resource()
//   // console.log('users():', _ObjectArray()) // [{}]
//   // console.groupEnd()
//   print('objectArray', _ObjectArray)
// })
// createEffect(() => {
//   // console.group('createAsync string')
//   // console.log('string:', sString) // () => resource()
//   // console.log('string():', sString()) // 'getString: hello world'
//   // console.log('sString() is a:', typeof sString()) // string
//   // // console.log('string.latest:', sString.latest) // 'getString: hello world'
//   // console.groupEnd()
//   print('string', _String)
// })
// createEffect(() => {
//   // console.group('createAsync object')
//   // console.log('object:', sObject) // () => resource()
//   // console.log('object():', sObject()) // { message: "getObject: hello world" }
//   // console.log('sObject() is a:', typeof sObject()) // object
//   // // console.log('object.latest:', sObject.latest) // { message: "getObject: hello world" }
//   // console.groupEnd()
//   print('object', _Object)
// })
// createEffect(() => {
//   // console.group('createAsync number')
//   // console.log('number:', sNumber) // () => resource()
//   // console.log('number():', sNumber()) // 42
//   // console.log('sNumber() is a:', typeof sNumber()) // number
//   // console.log('number.latest:', sNumber.latest) // 42
//   // console.groupEnd()
//   print('number', _Number)
// })
