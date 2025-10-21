import type { User, ApiResponse, ActionResponse } from '~/types'
import { action, query, json, redirect } from '@solidjs/router'
import { logFn, log } from '~/utils'
import { db } from './db'
import { AddUserSchema, UpdateUserSchema, DeleteUserSchema } from './apiSchemas'

import { wait } from '~/routes/wait'

const modName = 'client api'

//*-------------------------
//* Users API
//*-------------------------

export const getUsers = query(
  async (id?: string): Promise<ApiResponse<User>> => {
    'use server'
    // await wait(2000)
    try {
      // logFn(modName, 'getUsers')
      const res = await db.get(id ? `/users/${id}` : '/users')
      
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

export const updateUser = action(
  async (formData: FormData): Promise<ActionResponse> => {
    'use server'
    // logFn(modName, 'updateUser')
    console.clear()
    const data = formDataToObject(formData)
    const validate = UpdateUserSchema.safeParse(data)
    // log('blue', 'updateUser|validate:', validate)
    if (!validate.success) {
      log('red', 'updateUser|validation errors:', validate.error.format())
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
    //TODO: get rid of this step
    const newUserData = { id, name, age, isAdmin, isDefault } as User
    // log('blue', 'updateUser:', { newUserData })
    const res = await db.update(`/users/${id}`, newUserData)

    // log('blue', 'updateUser|res:', res)
  },
  'updateUser'
)

export const deleteUser = action(async (id: number) => {
  'use server'
  // logFn(modName, 'deleteUser')
  const validate = DeleteUserSchema.safeParse({ id })
  // log('blue', 'deleteUser|validate:', validate)
  if (!validate.success) {
    log('red', 'deleteUser|validation errors:', validate.error.format())
    return {
      success: false,
      data: [],
      errors: 'Validation errors',
    }
  }
  const res = await db.delete(`/users/${id}`)
  // log('blue', 'deleteUser|res:', res)
}, 'deleteUser')

export const addUser = action(async (formData: FormData) => {
  'use server'
  logFn(modName, 'addUser')
  const newUserData = formDataToObject(formData)
  const validate = AddUserSchema.safeParse(newUserData)
  console.log('validation:', { newUserData, validate })
  if (!validate.success) {
    log('red', 'addUser|validation errors:', validate.error.format())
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
  const validatedUser = validate.data
  log('blue', 'newUserData:', { validatedUser })
  const res = await db.add(`/users`, validatedUser)

  log('blue', 'addUser', { res })
}, 'addUser')

//*-------------------------
//* UTILITY
//*-------------------------

function formDataToObject(formData: FormData): Record<string, any> {
  const obj: Record<string, any> = {}
  formData.forEach((value, key) => {
    obj[key] = value
  })
  return obj
}