import type { User } from '~/types'
import { query } from '@solidjs/router'
import { getData } from './db'

export function wait(ms: number = 2000) {
  console.log('wait')
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const getString = query(async (): Promise<string> => {
  'use server'
  return 'getString: hello world'
}, 'getString')

export const getNumber = query(async (): Promise<number> => {
  'use server'
  return 42
}, 'getNumber')

export const getBoolean = query(async (): Promise<boolean> => {
  'use server'
  return true
}, 'getBoolean')

export const getNull = query(async (): Promise<null> => {
  'use server'
  return null
}, 'getNull')

export const getObject = query(async (): Promise<object> => {
  'use server'
  return { message: "getObject: hello world" }
}, 'getObject')

export const getStringArray = query(async (id?: string): Promise<string[]> => {
  'use server'
  return ["one", "two", "three"]
}, 'getStringArray')

export const getObjectArray = query(async (id?: string): Promise<object[]> => {
  'use server'
  return [{id: 1,name: "one"},{id: 2,name: "two"}]
}, 'getUsers')




