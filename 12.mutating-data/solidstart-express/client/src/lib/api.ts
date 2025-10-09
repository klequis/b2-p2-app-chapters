import type { User } from '~/types'
import { action, query, json } from '@solidjs/router'
import { getData, setData } from './db'
import { arrayInsertObj } from '~/utils'

// export const getUsers = query(async (id?: string): Promise<User[]> => {

export const getTada = query(async () => {
  'use server'
  const a = await fetch('https://localhost:3000/')
  console.log('getTada called', a)
  return 'tada'
}, 'getTada')

export const getUsers = query(async (id?: string) => {
  'use server'
  console.log('getUsers called with id:', id);
  
  try {
  const data = (await getData('users', 'data')) as User[]
  // throw new Error('Simulated fetch error')
  if (!data) return json([])
  if (id) {
    const a = data.find((user) => user.id === Number(id))
    return a ? json([a]) : json([])
  }

  return data
  } catch (e) {
    console.error('Error in getUsers:', e)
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
