import * as z from "zod";
// export type User = {
//   id: number
//   name: string
//   age?: number
//   isadmin: boolean
//   default?: boolean
// }

export const UserSchema = z.object({
  // id: z.number().min(1),
  // id: z.string().pipe(z.transform(val => z.coerce.number(val)).transform(num => z.number())),
  id: z.coerce.number().min(1),
  name: z.string().min(1).max(100),
  age: z.coerce.number().min(0).optional(),
  isAdmin: z.coerce.boolean(),
  isDefault: z.coerce.boolean().optional(),
});

// export const UserSchema = z.object({
//   id: z.number().min(1),
//   name: z.string().min(5).max(100),
//   age: z.number().min(0).optional(),
//   isadmin: z.boolean(),
//   default: z.boolean().optional(),
// });

export type User = z.infer<typeof UserSchema>;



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
  errors: any
  
} | void

/*
errors: {
    errors: any // [{field: string, message: string}]
  }
*/
