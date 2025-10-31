import * as z from "zod";

// User schemas - copied from client/src/client-api/schemas.ts and adapted for server
export const AddUserSchema = z.object({
  name: z.string().min(1).max(100),
  age: z.coerce.number().min(0).optional(),
  // Transform undefined to false, otherwise must be true or false
  isadmin: z.union([z.boolean(), z.undefined()]).transform(v => v === undefined ? false : v),
  isDefault: z.union([z.boolean(), z.undefined()]).transform(v => v === undefined ? false : v),
});

export const UpdateUserSchema = z.object({
  id: z.coerce.number().min(1),
  name: z.string().min(1).max(100).optional(),
  age: z.coerce.number().min(0).optional(),
  // Transform undefined to false, otherwise must be true or false
  isadmin: z.union([z.boolean(), z.undefined()]).transform(v => v === undefined ? false : v),
  isDefault: z.union([z.boolean(), z.undefined()]).transform(v => v === undefined ? false : v)
});

export const DeleteUserSchema = z.object({
  id: z.coerce.number().min(1),
});

// Car schemas - copied from client/src/client-api/schemas.ts and adapted for server
export const AddCarSchema = z.object({
  make: z.string().min(1).max(100),
  model: z.string().min(1).max(100),
  year: z.coerce.number().min(1886),
  miles: z.coerce.number().min(0).default(0),
});

export const UpdateCarSchema = z.object({
  id: z.coerce.number().min(1),
  make: z.string().min(1).max(100).optional(),
  model: z.string().min(1).max(100).optional(),
  year: z.coerce.number().min(1886).optional(),
  miles: z.coerce.number().min(0).optional(),
});

export const DeleteCarSchema = z.object({
  id: z.coerce.number().min(1),
});

// Export types for use in routes
export type CreateUser = z.infer<typeof AddUserSchema>;
export type UpdateUser = z.infer<typeof UpdateUserSchema>;
export type DeleteUser = z.infer<typeof DeleteUserSchema>;
export type CreateCar = z.infer<typeof AddCarSchema>;
export type UpdateCar = z.infer<typeof UpdateCarSchema>;
export type DeleteCar = z.infer<typeof DeleteCarSchema>;