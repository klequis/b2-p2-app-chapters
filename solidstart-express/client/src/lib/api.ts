import type { User, ApiResponse, ActionResponse } from '~/types'
import { action, query, json, redirect } from '@solidjs/router'
import { arrayInsertObj, logFn } from '~/utils'
import { log } from '~/utils/log'
import { deleteJson, getJson, patchJson, postJson } from './jsonFetch'

import { wait } from '~/routes/wait'
import { isNumber, isBoolean, toBoolean } from '~/utils/validate'
// import { db } from '~/lib/db'
import { db} from './db'

const modName = 'client api'

/*
async read(userId) {
  const data = await fetchJson(`api/todo/${userId}`, {
    method: 'GET'
  })
  return data
},
*/

export const deleteUser2 = action(async (id: number) => {
  'use server'
  logFn(modName, 'deleteUser')
  // const res = await deleteJson(`http://localhost:4001/users/${id}`)
  const res = await db('/users', 'delete', id)
  log('blue', 'deleteUser|res:', res)
}, 'deleteUser')

export const getQ = query(async () => {
  'use server'
  const res = await db('/users', 'get')
}, 'getQ')


export const addUser2 = action(async (formData: FormData) => {
  'use server'
  logFn(modName, 'addUser')
  const newUserData = _userFromFormData(formData) as User
  log('blue', 'addUser|newUserData:', { newUserData })
  // const res = await postJson(`http://localhost:4001/users`, newUserData)
  const res = await db('/users', 'add', newUserData)
  log('blue', 'addUser|postJson res:', res)
}, 'addUser')

export const getUsers = query(
  async (id?: string): Promise<ApiResponse<User>> => {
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
  },
  'getUsers'
)

//! addUser notes

/*
async create(userId, todo) {
  const data = await fetchJson(`api/todo/${userId}`, {
    method: 'POST',
    body: JSON.stringify(todo)
  })
  return data
}
*/

export const addUser = action(async (formData: FormData) => {
  'use server'
  logFn(modName, 'addUser')
  const newUserData = _userFromFormData(formData) as User
  log('blue', 'addUser|newUserData:', { newUserData })
  const res = await postJson(`http://localhost:4001/users`, newUserData)
  log('blue', 'addUser|postJson res:', res)
}, 'addUser')

/*
async update(userId, todoId, todo) {
  const data = await fetchJson(`api/todo/${userId}/${todoId}`, {
    method: 'PATCH',
    body: JSON.stringify(todo)
  })
  return data
}
*/

// const id = (value: string) => Number(value) as number
// const name = (value: string) => value as string
// const age = (value: string | number) => {
//     const num = Number(value)
//     return Number.isNaN(num) ? value as string : value as number
//   }
// const  isadmin = (value: string) => {return (value: unknown) => value as boolean}
// const  isdefault =  (value: string) => {return (value: unknown) => value as boolean}

const chkId = (v: FormDataEntryValue) =>
  v ? (Number(v) as number) : Error('ID is required')
const chkName = (v: FormDataEntryValue) =>
  v ? (String(v) as string) : Error('Name is required')

// const numFrom
// const chkAge = (v:FormDataEntryValue) => {
//   if (v === null) return Error('Age is required')
//   const a = v !== null ?   : v.toString().trim()
//   const num = Number(v)
//   return Number.isNaN(num) ? v as string : v as number
// }

function _getFormData(formData: FormData) {
  const x = { id: '1', name: 'five', age: 'undefined' }

  const formObject = Object.fromEntries(formData.entries())
  log('blue', 'id', isNumber(formObject.id) ? Number(formObject.id) : "error id is required")
}

export const updateUser = action(
  async (formData: FormData): Promise<ActionResponse> => {
    'use server'
    _getFormData(formData)
    // for (const pair of formData.entries()) {
    //   console.log(pair[0], pair[1])
    // }
    
    // const a = formData.entries()
    // const a = formData.entries() //.map(([key, value]) => console.log([key, value]));
    
    
    
    const errors: string[] = []
    // step 1: get raw values
    const idRaw = formData.get('id')
    const nameRaw = formData.get('name')
    const ageRaw = formData.get('age')
    const isadminRaw = formData.get('isadmin')
    const defaultRaw = formData.get('default')
    log('blue', 'updateUser|raw values:', {
      idRaw,
      nameRaw,
      ageRaw,
      isadminRaw,
      defaultRaw,
    })

    const id = isNumber(idRaw) ? Number(idRaw) : errors.push('Invalid ID')
    const name = nameRaw ? String(nameRaw) : errors.push('Name is required')
    const age = isNumber(ageRaw) ? Number(ageRaw) : errors.push('Invalid Age')
    // isadmin and isdefault will be `false` if `null`
    const isadmin = isBoolean(isadminRaw) ? toBoolean(isadminRaw) : null
    const isdefault = isBoolean(defaultRaw) ? toBoolean(defaultRaw) : null

    if (errors.length > 0) {
      // return new Error(JSON.stringify({ errors }))
      return { success: false, data: [], errors: errors }
    }

    logFn(modName, 'updateUser')
    const newUserData = { id, name, age, isadmin, default: isdefault } as User

    log('blue', 'updateUser:', { newUserData })
    const res = await patchJson(
      `http://localhost:4001/users/${id}`,
      newUserData
    )
    log('blue', 'updateUser|res:', res)
  },
  'updateUser'
)

/*
async delete(userId, todoId) {
  const data = await fetchJson(`api/todo/${userId}/${todoId}`, {
    method: 'DELETE'
  })
  return data
},
*/

export const deleteUser = action(async (id: number) => {
  'use server'
  logFn(modName, 'deleteUser')
  const res = await deleteJson(`http://localhost:4001/users/${id}`)
  log('blue', 'deleteUser|res:', res)
}, 'deleteUser')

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

function _userFromFormData(formData: FormData): Partial<User> {
  const hasId = formData.get('id') !== null
  const id = hasId ? Number(formData.get('id')) : undefined

  const name = formData.get('name') as User['name']
  const age = formData.get('age') as User['age'] // as number | "not disclosed"
  const isadmin = formData.get('isadmin') === 'true' ? true : false

  const userData: Partial<User> = hasId
    ? { id, name, age, isadmin }
    : { name, age, isadmin }
  return userData
}

// Type that maps field names to their types
