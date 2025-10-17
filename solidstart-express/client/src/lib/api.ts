import type { User, ApiResponse } from '~/types'
import { action, query, json, redirect } from '@solidjs/router'
import { arrayInsertObj, logFn } from '~/utils'
import { log } from '~/utils/log'
import { getJson, postJson } from './jsonFetch'

import { wait } from '~/routes/wait'


const modName = 'client api'

//ClientResponse
//ServerResponse
//ResponseData
//ApiData
//FetchData
//ServerData
// DataResponse

export const getUsers = query(async (id?: string): Promise<ApiResponse<User>> => {
  'use server'
  // await wait(2000)
  // return { success: false, data: [] as User[], error: "fake error" }
  try {
    // logFn(modName, 'getUsers')
    const res = await getJson('http://localhost:4001/users')
    if (!res.success) {
      const err = `${res.error?.status}: ${res.error?.statusText}`
      // log('red', 'data not OK', err)
      return { success: false, data: [] as User[], error: err }
    }
    if (id) {
      const a = res.data.find((user: User) => user.id === Number(id))
      const b = a ? [a] : ([] as User[])
      return { success: true, data: b, error: null }
    }
    return { success: true, data: res.data, error: null }
  } catch (e) {
    return { success: false, data: [] as User[], error: 'Unknown error' }
  }
}, 'getUsers')

//! addUser notes
/*

async read(userId) {
  const data = await fetchJson(`api/todo/${userId}`, {
    method: 'GET'
  })
  return data
},

async create(userId, todo) {
  const data = await fetchJson(`api/todo/${userId}`, {
    method: 'POST',
    body: JSON.stringify(todo)
  })
  return data
}

async delete(userId, todoId) {
  const data = await fetchJson(`api/todo/${userId}/${todoId}`, {
    method: 'DELETE'
  })
  return data
},

async update(userId, todoId, todo) {
  const data = await fetchJson(`api/todo/${userId}/${todoId}`, {
    method: 'PATCH',
    body: JSON.stringify(todo)
  })
  return data
}
*/

export const addUser = action(async (formData: FormData) => {
  'use server'
  logFn(modName, 'addUser')
  const name = formData.get('name') as string
  const isadmin = formData.get('isadmin') === 'true' ? true : false
  log('blue', 'addUser:', { name, admin: isadmin })
  // const allUsers = await getUsers()
  // const allUsers = await getData('users', 'data') as User[]
  // const newId = await _nextID()
  const newUserData = { name, isadmin }

  const data = await postJson(`http://localhost:4001/users`, newUserData)
  log('blue', 'addUser data:', data)
}, 'addUser')

/*
log('blue', 'addUser:', {newUser, allUsers})
  const newUsers = arrayInsertObj(newUser, allUsers, newId)
  log('blue', 'newUsers:', newUsers)
  await Promise.all([
    setData('users', 'data', newUsers),
    setData('users', 'counter', newId),
  ])
*/
// async function _nextID(): Promise<number> {
//   const a = (await getData('users', 'counter')) as number | null
//   return a === null ? 0 : a + 1
// }
