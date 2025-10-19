// export function fetchJson(url: string, method: string) {
//     return fetch(url, { method }).then((res) => res.json())
// }

import { QueryResponse } from '~/types'
import { logFn } from '~/utils'
import { log } from '~/utils/log'

// maybe: Accept: 'application/json',
const headers = { 'Content-Type': 'application/json' }

const modName = 'jsonFetch'

async function _fetch(
  url: string,
  method: string,
  body?: object
): Promise<QueryResponse> {
  const fetchOpt = {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  }
  const res = await fetch(url, fetchOpt)
  if (!res.ok) {
    const error = { status: res.status, statusText: res.statusText }
    // return Promise.reject(mkResponse(false, [], error))
    return { success: false, data: [], error: error }
  }
  const json = await res.json()
  return { success: true, data: json, error: null }
}

// function mkResponse(
//   success: boolean,
//   data: [],
//   error: { status: number; statusText: string } | null
// ): QueryResponse {
//   return { success, data, error }
// }

// async function wrappedFetch(url: string, options: RequestInit) {
async function wrappedFetch(url: string, method: string, body?: object) {
  logFn(modName, 'wrappedFetch')
  log('blue', 'url,method,body:', { url, method, body })
  //   console.log('wrappedFetch options:', options)
  //   const res = await fetch(url, options)
  const fetchOpt = {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  }
  log('blue', 'fetchOpt:', fetchOpt)
  // const resZ = await fetch(url)
  const res = await fetch(url, fetchOpt) // .then((res) => res.json())
  log('blue', 'fetch response:', { res })
  // console.log({ ok: res.ok, status: res.status, statusText: res.statusText })

  //   console.log('red', 'res.status:', res.status)
  if (!res.ok) {
    const error = { status: res.status, statusText: res.statusText }
    return Promise.reject(mkResponse(false, [], error))
  }
  const json = await res.json()
  log('blue', 'wrappedFetch r:', json)
  return mkResponse(true, json, null)
}

// export function fetchJson(url: string, method: string) {
//   return wrappedFetch(url, { method, headers })
// }

export function getJson(url: string) {
  // logFn(modName, 'getJson')
  return wrappedFetch(url, 'GET')
}

export function postJson(url: string, body: object): Promise<QueryResponse> {
  logFn(modName, 'postJson')

  return wrappedFetch(url, 'POST', body)
  // return fetch(url, {
  //   method: 'POST',
  //   headers,
  //   body: JSON.stringify(body),
  // }).then((res) => res.json())
}

export function deleteJson(url: string): Promise<QueryResponse> {
  return wrappedFetch(url, 'DELETE')
  // return fetch(url, {
  //   method: 'DELETE',
  //   headers,
  // }).then((res) => res.json())
}

export function patchJson(url: string, body: object): Promise<QueryResponse> {
  wrappedFetch()
  // return fetch(url, {
  //   method: 'PATCH',
  //   headers,
  //   body: JSON.stringify(body),
  // }).then((res) => res.json())
}

export function putJson(url: string, body: object): Promise<QueryResponse> {
  return fetch(url, {
    method: 'PUT',
    headers,
    body: JSON.stringify(body),
  }).then((res) => res.json())
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Example usage of sleep
// await sleep(1000) // sleep for 1 second

// Usage examples:

// const data = await fetchJson('/api/users', 'GET')
// const newUser = await postJson('/api/users', { name: 'John', admin: false })
// const deletedUser = await deleteJson('/api/users/1')
// const updatedUser = await patchJson('/api/users/1', { name: 'Jane' })
// const replacedUser = await putJson('/api/users/1', { name: 'Jane', admin: true })
