export type User = {
  id: number
  name: string
  age?: number
  isadmin: boolean
  default?: boolean
}

// export type ApiResponse<T> =
//   | { success: true; data: T[]; error: null }
//   | { success: false; data: T[]; error: string | any[] }

//TODO: Response typs
//* QueryResponse  - client side
//* ActionResponse - client side
//* ServerResponse - responses from fetchJson

export type ApiResponse<T> =
  | { success: boolean; data: T[]; error: string | null }


export type QueryResponse = {
  success: boolean //res.ok
  data: [] //res.json()
  // res.status, res.statusText
  error: {status: number, statusText: string} | null
}

//! Do I need this type
export type ActionResponse = {
  success: boolean
  data: []
  errors: {
    errors: [{field: string, message: string}]
  }
} | void
