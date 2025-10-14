import type { User } from '~/types'
import { action, query, json, redirect } from '@solidjs/router'
import { getData, setData } from './db'
import { arrayInsertObj } from '~/utils'
import { log } from '~/utils/log'
import { wait } from '~/routes/wait'

export type UserResponse =
  | { success: boolean; data: User[]; error: null }
  | { success: false; data: User[]; error: string }

export const getUsers = query(async (id?: string): Promise<UserResponse> => {
  'use server'
  
  try {
    await wait(1000) // simulate delay
    const data = await fetch('http://localhost:4001/users')
    if (!data.ok) {
      const err = `${data.status}: ${data.statusText}`
      // log('red', 'data not OK', err)
      return { success: false, data: [] as User[], error: err }
    }

    const jsonData = await data.json()
    // log('blue', 'jsonData', Array.isArray(jsonData))
    if (!jsonData) {
      return {
        success: false,
        data: [] as User[],
        error: 'Failed to fetch users',
      }
    }
    if (id) {
      const a = jsonData.find((user: User) => user.id === Number(id))
      const b = a ? [a] : ([] as User[])
      // log('blue', 'getUsers - found user:', b)
      return { success: true, data: b, error: null }
    }
    // log('blue', 'returning all users:', jsonData)
    return { success: true, data: jsonData, error: null }
  } catch (e) {
    return { success: false, data: [] as User[], error: 'Unknown error' }
  }
}, 'getUsers')

export const addUser = action(async (formData: FormData) => {
  'use server'
  const name = formData.get('name') as string
  const admin = formData.get('isadmin') === 'true' ? true : false
  log('green', 'addUser:', {name, admin})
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
