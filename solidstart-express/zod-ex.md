# ZOD

best reference: https://betterstack.com/community/guides/scaling-nodejs/zod-explained/

Examples are from many sources.

```tsx
const UserSchema = z.object({
  name: z.string().min(3),
  email: z.string().email()
});

app.post("/users", (req, res) => {
  const result = UserSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.format() });
  }
  // result.data is now typed and validated
});

// OR

import axios from 'axios';
import { z } from 'zod';

// Define the schema for the expected data
const PostSchema = z.object({
  id: z.number(),
  title: z.string(),
  body: z.string(),
  userId: z.number(),
});

type Post = z.infer<typeof PostSchema>;

const fetchPost = async (postId: number): Promise<Post | null> => {
  try {
    const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`);
    const result = PostSchema.safeParse(response.data);

    if (result.success) {
      console.log('Post data is valid:', result.data);
      return result.data;
    } else {
      console.error('Validation errors:', result.error.errors);
      return null;
    }
  } catch (error) {
    console.error('API error:', error);
    return null;
  }
};


```

```tsx
const schema = z.union([z.string(), z.number()]);
```

```tsx
const envSchema = z.object({ API_URL: z.string().url(), PORT: z.number() });
envSchema.parse(process.env);
```

```ts
const addressSchema = z.object({
  street: z.string().min(1),
  city: z.string().min(1),
  zipCode: z.string().regex(/^\d{5}(-\d{4})?$/),
  country: z.string().min(2).max(2)
});

const userProfileSchema = z.object({
  personalInfo: userRegistrationSchema,
  addresses: z.array(addressSchema).min(1).max(3),
  preferences: z.object({
    newsletter: z.boolean(),
    notifications: z.array(z.enum(["email", "sms", "push"]))
  })
});
```

