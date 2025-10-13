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
  const _ObjectArray = createAsyncStore(() => getObjectArray())
  const _StringArray = createAsync(() => getStringArray())
  const _Boolean = createAsync(() => getBoolean())
  const _Null = createAsync(() => getNull())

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

  function print(grpName: string, res: any) {
    
    console.group(grpName)
    console.log(grpName, res)
    // console.log(`${grpName} isProxy:`, res().toString())
    console.log(`${grpName}():`, res())
    console.log(`typeof ${grpName}():`, typeof res())
    console.log(`${grpName}.latest:`, res.latest)
    console.groupEnd()
  }

  return (
    <>
      <h1>Summary</h1>
      <p>The returned value of <code>createAsync</code> is always a <code>() => resource()</code>.</p>
      <p>When the query returns:</p>
      <ul>
        
        <li>a primitive you will get back a primitive of the type returned</li>
        <li>an array of primitives you will get back an array of primitives of the type returned</li>
        <li>an object you will get back an object.</li>
        <li>an array of objects you will get back a proxy.</li>
      </ul>
    </>
  )
}

// createEffect(() => {
//   // for createAsyncStore
//   // console.group('createAsyncStore')
//   // console.log('users:', uAsyncStore) // () => resource()
//   // console.log('users():', uAsyncStore()) // Proxy(Array)
//   // // These two are different syntaxes to get the latest value
//   // console.log('users()?.[0]:', uAsyncStore()?.[0])
//   // console.log('users.latest', uAsyncStore.latest?.[0])
//   // console.groupEnd()
//   // print('createAsyncStore', uAsyncStore)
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
