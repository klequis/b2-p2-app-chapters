import * as z from "zod";


// Base schema without ID (for creating new users)
export const AddUserSchema = z.object({
  name: z.string().min(1).max(100),
  age: z.coerce.number().min(0).optional(),
  isAdmin: z.coerce.boolean().default(false),
  isDefault: z.coerce.boolean().default(false),
});

// Update schema with optional ID (for partial updates)
export const UpdateUserSchema = z.object({
  id: z.coerce.number().min(0),
  name: z.string(),
  age: z.coerce.number().min(0).optional(),
  isAdmin: z.boolean(),
  isDefault: z.boolean()
});

export const DeleteUserSchema = z.object({
  id: z.number(),
});

// export type CreateUser = z.infer<typeof AddUserSchema>;
// export type UpdateUser = z.infer<typeof UpdateUserSchema>;