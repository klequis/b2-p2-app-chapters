import type { User } from '~/types'
import { action, query, json } from '@solidjs/router'
import { getData, setData } from './db'
import { arrayInsertObj } from '~/utils'
import { log } from '~/utils/log'

export const getUsers = query(async (id?: string) => {
  'use server'
  // console.log('getUsers called with id:', id);

  try {
    log('blue', 'API before fetch')
    // fetch does not throw
    const data = await fetch('http://localhost:4001/users')
    log('blue', 'API after fetch')
    // log('blue', 'data.status', data.status)
    // log('blue', 'data.status.Text', data.statusText)
    // log('blue', 'data.text', await data.text()) // html os error
    // log('blue', 'data.body', data.body) // ReadableStream
    // log('blue', 'data.formData', await data.formData()) // error
    if (!data.ok) {
      const err = `${data.status}: ${data.statusText}`
      log('blue', err)
      return json(new Error(err))
    }

    const jsonData = (await data.json()) as User[]
    log('blue', 'API after jsonData')

    // if (!jsonData) return json([])
    if (!jsonData) return []
    if (id) {
      const a = jsonData.find((user) => user.id === Number(id))
      // return a ? json([a]) : json([])
      return a ? [a] : []
    }

    return jsonData
  } catch (e) {
    console.log('catch: Error in getUsers:', e)
    return json(new Error('Failed to fetch users'))
  }
}, 'getUsers')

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
