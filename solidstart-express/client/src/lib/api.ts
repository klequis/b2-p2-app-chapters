import type { User, ApiResponse, ActionResponse } from '~/types'
import { UserSchema } from '~/types'
import { action, query, json, redirect } from '@solidjs/router'
import { arrayInsertObj, logFn } from '~/utils'
import { log } from '~/utils/log'
// import { deleteJson, getJson, patchJson, postJson } from './jsonFetch'

import { wait } from '~/routes/wait'
import { isNumber, isBoolean, toBoolean } from '~/utils/validate'
// import { db } from '~/lib/db'
import { db } from './db'

const modName = 'client api'

//*-------------------------
//* DONE

export const getUsers = query(
  async (id?: string): Promise<ApiResponse<User>> => {
    'use server'
    // await wait(2000)
    try {
      // logFn(modName, 'getUsers')
      const res = await db('/users', 'get')
      if (!res.ok) {
        const err = `${res.status}: ${res.statusText}`
        return { success: false, data: [] as User[], error: err }
      }
      const resData = await res.json()
      if (id) {
        const a = resData.find((user: User) => user.id === Number(id))
        const b = a ? [a] : ([] as User[])
        return { success: true, data: b, error: null }
      }
      return { success: true, data: resData, error: null }
    } catch (e) {
      return { success: false, data: [] as User[], error: 'Unknown error' }
    }
  },
  'getUsers'
)

//*-------------------------
//* PENDING

//TODO Update
export const updateUser = action(
  async (formData: FormData): Promise<ActionResponse> => {
    'use server'
    logFn(modName, 'updateUser')
    console.clear()
    const data = formDataToObject(formData)
    const validate = UserSchema.safeParse(data)
    log('blue', 'updateUser|validate:', validate)
    if (!validate.success) {
      log('red', 'updateUser|validation errors:', validate.error.format())
      // const fieldErrors = validate.error.flatten().fieldErrors
      return {
        success: false,
        data: [],
        errors: 'Validation errors',
        // errors: {
        //   errors: Object.entries(fieldErrors).map(([field, messages]) => ({
        //     field,
        //     message: messages ? messages.join(', ') : 'Invalid value',
        //   })),
        // },
      }
    }
    const { id, name, age, isAdmin, isDefault } = validate.data

    logFn(modName, 'updateUser')
    //TODO: get rid of this step
    const newUserData = { id, name, age, isAdmin, isDefault } as User

    log('blue', 'updateUser:', { newUserData })
    const res = await db(`/users/${id}`, 'update', newUserData)
    
    log('blue', 'updateUser|res:', res)
  },
  'updateUser'
)

//TODO Add
export const addUser2 = action(async (formData: FormData) => {
  'use server'
  logFn(modName, 'addUser')
  // const newUserData = _userFromFormData(formData) as User
  const newUserData = formDataToObject(formData)
  const v = UserSchema.safeParse(newUserData)
  console.log('validation v:', v)
  if (!v.success) {
    log('red', 'addUser|validation errors:', v.error.format())
    return
  }
  log('blue', 'addUser|newUserData:', { newUserData })
  // const res = await postJson(`http://localhost:4001/users`, newUserData)
  // const res = await db('/users', 'add', newUserData)
  log('blue', 'addUser|postJson res:', res)
}, 'addUser')

export const addUser = action(async (formData: FormData) => {
  'use server'
  logFn(modName, 'addUser')
  const newUserData = _userFromFormData(formData) as User
  log('blue', 'addUser|newUserData:', { newUserData })
  const res = await postJson(`http://localhost:4001/users`, newUserData)
  log('blue', 'addUser|postJson res:', res)
}, 'addUser')

//TODO Delete

export const deleteUser2 = action(async (id: number) => {
  'use server'
  logFn(modName, 'deleteUser')
  // const res = await deleteJson(`http://localhost:4001/users/${id}`)
  const res = await db(`/users/${id}`, 'delete')
  log('blue', 'deleteUser|res:', res)
}, 'deleteUser')

export const deleteUser = action(async (id: number) => {
  'use server'
  logFn(modName, 'deleteUser')
  const res = await deleteJson(`http://localhost:4001/users/${id}`)
  log('blue', 'deleteUser|res:', res)
}, 'deleteUser')

//*-------------------------
//* UTILITY

function formDataToObject(formData: FormData): Record<string, any> {
  const obj: Record<string, any> = {}
  formData.forEach((value, key) => {
    obj[key] = value
  })
  return obj
}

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
  log(
    'blue',
    'id',
    isNumber(formObject.id) ? Number(formObject.id) : 'error id is required'
  )
}

/*
async delete(userId, todoId) {
  const data = await fetchJson(`api/todo/${userId}/${todoId}`, {
    method: 'DELETE'
  })
  return data
},
*/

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
    ? { id, name, age, isAdmin: isadmin }
    : { name, age, isAdmin: isadmin }
  return userData
}

// Type that maps field names to their types
