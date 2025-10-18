export type User = {
  id: number
  name: string
  age: number | "not disclosed"
  isadmin: boolean
  default?: boolean
}

export type ApiResponse<T> =
  | { success: boolean; data: T[]; error: null }
  | { success: false; data: T[]; error: string }

export type FetchResponse = {
  success: boolean //res.ok
  data: [] //res.json()
  // res.status, res.statusText
  error: {status: number, statusText: string} | null
}
