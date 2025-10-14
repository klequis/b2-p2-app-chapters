export type User = {
  id: number
  name: string
  admin: boolean
  default?: boolean
}

export type ApiResponse<T> =
  | { success: boolean; data: T[]; error: null }
  | { success: false; data: T[]; error: string }

  //ApiResponse
//FetchResponse

export type FetchResponse = {
  success: boolean //res.ok
  data: []
  error: {status: number, statusText: string} | null
}
