import type { User, QueryResponse, ActionResponse } from '~/types'
import { action, query, json, redirect } from '@solidjs/router'
import { logFn, log, logResponse } from '~/utils'
//* Note: getItems is plural and the others are singular
import { getItems, updateItem, addItem, deleteItem } from './expressData'
import { AddUserSchema, UpdateUserSchema, DeleteUserSchema } from './schemas'
import { isArray } from '~/utils/isArray'
import { wait } from '~/routes/wait'

const modName = 'client api'

//*-------------------------
//* Users API
//*-------------------------

export const getUsers = query(
  //* to test catching errors throw from db.ts
  async (id?: string): Promise<QueryResponse<User>> => {
    'use server'

    logFn(modName, 'getUsers')

    try {
      // throw new Error(`Test error from ${modName} | getUsers`)
      await wait(1000)
      const path = id ? `/server/users/${id}` : '/server/users'

      const res: Response = await getItems(path)

      if (!res.ok) {
        const jsonErr = await res.json()
        return {
          success: false,
          data: [] as User[],
          error: jsonErr,
        }
      }
      const jsonData: User[] = await res.json()
      isArray('jsonData', jsonData)
      return { success: true, data: jsonData, error: null }
    } catch (e) {
      log('red', 'getUsers|error:', e)
      return unknownError('Failed to get users')
    }
  },
  'getUsers'
)

export const addUser = action(
  async (formData: FormData): Promise<ActionResponse> => {
    'use server'

    await wait(2000)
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
    const res = await addItem(`/server/users`, validatedUser)
    throw redirect('/users')
    // log('blue', 'addUser', { res })
  },
  'addUser'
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
    const res = await updateItem(`/server/users/${id}`, newUserData)

    // log('blue', 'updateUser|res:', res)
  },
  'updateUser'
)

export const deleteUser = action(
  async (id: number): Promise<ActionResponse> => {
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
    const res = await deleteItem(`/server/users/${id}`)
    // log('blue', 'deleteUser|res:', res)
  },
  'deleteUser'
)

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

function unknownError(details: string): QueryResponse<User> {
  return {
    success: false,
    data: [] as User[],
    error: { message: `UNKNOWN_ERROR: ${modName} | ${details}` },
  }
}
