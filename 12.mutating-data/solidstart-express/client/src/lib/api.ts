import type { User } from '~/types'
import { action, query, json, redirect } from '@solidjs/router'
import { getData, setData } from './db'
import { arrayInsertObj } from '~/utils'
import { log } from '~/utils/log'
import { onMount } from 'solid-js/types/server/reactive.js'

export type UserResponse =
  | { success: boolean; data: User[]; error: null }
  | { success: false; data: User[]; error: string }

export const getUsers = query(async (id?: string) => {
  'use server'
  // console.log('getUsers called with id:', id);

  try {
    const data = await fetch('http://localhost:4001/users')
    if (!data.ok) {
      const err = `${data.status}: ${data.statusText}`
      log('red', 'data not OK', err)
      // return json(new Error(err))
      return { success: false, data: [] as User[], error: err }
    }
    //
    //TODO: what would be in data.json if no data returned?
    //
    const jsonData = await data.json()
    log('blue', 'jsonData', Array.isArray(jsonData))
    if (!jsonData) {
      log('red', 'no jsonData')
      return []
      // return {
      //   success: false,
      //   data: [] as User[],
      //   error: 'Failed to fetch users',
      // }
    }
    if (id) {
      const a = jsonData.find((user: User) => user.id === Number(id))
      // return a ? [a] : []
      const b = a ? [a] : ([] as User[])
      log('blue', 'getUsers - found user:', b)
      // return { success: true, data: b, error: null }
      return b
    }
    log('blue', 'returning all users:', jsonData )
    // return { success: true, data: jsonData, error: null }
    return jsonData
  } catch (e) {
    return { success: false, data: [] as User[], error: 'Unknown error' }
  }
}, 'getUsers')

// export const getUsers = query(async (id?: string) => {
//   'use server'
//   // console.log('getUsers called with id:', id);

//   try {
//     // log('blue', 'API before fetch')
//     // fetch does not throw
//     const data = await fetch('http://localhost:4001/users')
//     // log('blue', 'API after fetch')
//     // log('blue', 'data.status', data.status)
//     // log('blue', 'data.status.Text', data.statusText)
//     // log('blue', 'data.text', await data.text()) // html os error
//     // log('blue', 'data.body', data.body) // ReadableStream
//     // log('blue', 'data.formData', await data.formData()) // error
//     if (!data.ok) {
//       const err = `${data.status}: ${data.statusText}`
//       // log('blue', 'data not OK', err)
//       return json(new Error(err))
//       // throw redirect('/fatal')
//     }

//     const jsonData = (await data.json()) as User[]
//     // log('blue', 'API after jsonData')

//     // if (!jsonData) return json([])
//     if (!jsonData) return []
//     if (id) {
//       const a = jsonData.find((user) => user.id === Number(id))
//       // return a ? json([a]) : json([])
//       return a ? [a] : []
//     }

//     return jsonData
//   } catch (e) {
//     log('red', '**** CATCH - API catch in getUsers')
//     console.log('catch: Error in getUsers:', e)
//     return json(new Error('Failed to fetch users'))
//   }
// }, 'getUsers')

export const addUser = action(async (formData: FormData) => {
  'use server'
  const name = formData.get('name') as string
  const admin = formData.get('isadmin') === 'true' ? true : false
  const allUsers = await getUsers()
  const newId = await _nextID()
  const newUser = { id: newId, name, admin }
  const newUsers = arrayInsertObj(newUser, allUsers)
  await Promise.all([
    setData('users', 'data', newUsers),
    setData('users', 'counter', newId),
  ])
}, 'addUser')

async function _nextID(): Promise<number> {
  const a = (await getData('users', 'counter')) as number | null
  return a === null ? 0 : a + 1
}
