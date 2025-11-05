# SolidJS Start Express Client

This is the client-side application built with SolidJS Start.

## Prettier Configuration

Prettier
-------

This example uses a project-local Prettier configuration in `.prettierrc.json`.

If formatting doesn't apply in your editor, make sure your editor is configured to use the project's Prettier (not a global one), or run formatting from the terminal:

- Install: `pnpm install --dev prettier` (or `npm i -D prettier`)
- Format files: `pnpm format`

# My summary
OK, great! It should mimic what happens with a fetch call. Give that a try.

*There is no submission with `query`!!*
- If I throw an error it goes to the error boundary
- If I return `json()`
  - The return type becomes: Promise<(User | undefined)[] | Error>
- For `query`, Strello never throws an error, it generally redirects. 
  - I NEED TO THINK REALLY HARD ABOUOT THIS

# Chat

klequis: @workspace /explain Type 'CustomResponse<Error>' is missing the following properties from type 'User[]': length, pop, push, concat, and 35 more.

Workspace: The type error is because `json(...)` returns a `CustomResponse<Error>`, but `getUsers` is declared to return `Promise<User[]>`. You must return a `User[]` (or throw) — `json()` is for HTTP route responses, not internal query returns.

Recommended fix: throw the error (or return a fallback array). Throwing keeps the type consistent and surfaces the failure to the caller.

Suggested change (recommended):

````typescript
// ...existing code...
getUsers = query(async (id?: string): Promise<User[]> => {
  'use server'
  try {
    const data = (await getData('users', 'data')) as User[]
    if (!data) return []
    if (id) {
      const a = data.find((user) => user.id === Number(id))
      return a ? [a] : []
    }
    return data
  } catch (e) {
    console.error('Error in getUsers:', e)
    // Propagate as an exception (keeps return type Promise<User[]>)
    throw new Error('Failed to fetch users')
  }
}, 'getUsers')
// ...existing code...
````

Alternate options:
- Return an empty array: `return []` (silently ignores the error).
- Change the function's return type to `Promise<User[] | CustomResponse<Error>>` if you genuinely need to return `json(...)` (not recommended; it couples query code to HTTP response shape).

Gotcha: `json()` is intended for route responses; prefer `throw` or return a proper `User[]` from query functions.

klequis: what references are you using?

GitHub Copilot: I'll create a tiny todo list and mark the first task in-progress so I can record and return the exact references I used. Then I'll list those files/symbols and mark the todos done. 

Created 2 todos

I'll mark the first todo completed and set the second todo to in-progress; outcome: tracking state before I return the exact references. 

Starting (2/2) *Return references to user*

I'll mark the todo that returns the references as completed, then list the exact files and symbols I used in the earlier diagnostic (so you can verify them). 

Completed (2/2) *Return references to user*

Progress update — done: I collected and will now list the exact references I used when diagnosing the type error.

References I used
- Files in node_modules (types/response)
  - response.d.ts
    - symbol: json (returns CustomResponse<T>)
  - types.d.ts
    - symbol: CustomResponse<T>

- Your project files
  - api.ts
    - symbol: getUsers (query function I referred to)
  - db.ts
    - symbols: getData, setData (storage helpers used by getUsers)
  - types.ts
    - symbol: User (the expected return type)

What I inferred and why
- I inferred that `getUsers` should return `Promise<User[]>` because it's a query used as preloaded data in UI components (see `src/components/showUsers.tsx` in the repo guidance). The `json()` helper is for HTTP route responses (hence returns `CustomResponse<Error>`) and therefore is the wrong type to return from a query.

If you'd like, I can:
- Open the exact lines in those files and paste the relevant snippets here.
- Apply the suggested fix to api.ts and run a quick type-check/build.

klequis: for getUsers in api.ts, what should the return type be

GitHub Copilot: I'll open api.ts to see `getUsers` implementation and recommend an exact return type. I expect to return a Promise of `User[]` (or `User | User[]` if it sometimes returns a single user), and I'll verify the code. 

Read [](file:///home/carl/P/book/samples/example-steps/12.mutating-data/12.01.actions-submissions/src/lib/api.ts)

Short answer: Promise<User[]>

What to use
- Update the inner async function to explicitly return `Promise<User[]>`, for example:
  ```
  export const getUsers = query(async (id?: string): Promise<User[]> => {
    'use server'
    ...
  }, 'getUsers')
  ```

Why
- Your `getUsers` code always returns an array of `User` (possibly empty) or throws on error. Annotating `Promise<User[]>` matches the actual return values and lets callers (like `addUser`) treat the result as `User[]`.
- Avoid returning `json(...)` (which returns `CustomResponse<T>`) from this query — that causes the type mismatch you saw. If an error occurs, throw (or return a fallback `[]`) instead.

Edge cases / alternatives
- If you want callers to receive a single user when `id` is provided, keep returning `User[]` (current code returns `[user]`), or change to `Promise<User | null | User[]>` — but mixing shapes makes callers harder to type. Prefer a consistent shape: `User[]`.
- If you prefer not to throw, return `[]` on error, but that hides failures.

Want me to apply the exact change to api.ts and run a quick type-check?

klequis: what is returned if there is an error? It isn't a Promise<User[]> so what is it?

GitHub Copilot: I'll explain exactly what `getUsers` does on error, why that isn't a `CustomResponse<Error>`, and how callers should handle it.

## What `getUsers` does on error
In api.ts the `getUsers` function has this catch block:
```ts
} catch (e) {
  console.error('Error in getUsers:', e)
  throw new Error('Failed to fetch users')
}
```
So on an internal failure it throws a new `Error`.

## What that means at runtime / type-level
- Because the function is `async`, throwing an `Error` causes the returned Promise to be *rejected* with that `Error`.
- The resolved type remains `Promise<User[]>` (i.e., callers who `await` the function expect an array on success), but the Promise can reject with an `Error`.
- This is not a `CustomResponse<Error>` (the `json(...)` helper returns a `CustomResponse<T>`). You only get `CustomResponse<Error>` if you explicitly return `json(...)` (which you do not here).

TypeScript note: TypeScript's `Promise<T>` does not express the type of the rejection value — rejection types are not part of `Promise<T>`'s type signature. So `Promise<User[]>` is still correct even though the Promise may reject with an `Error`.

## How callers should handle it
- Use try/catch when awaiting:
  ```ts
  try {
    const users = await getUsers()
    // use users (User[])
  } catch (err) {
    // err is the thrown Error('Failed to fetch users')
  }
  ```
- Or handle the rejection with `.catch()`:
  ```ts
  getUsers().then(users => { /* ... */ }).catch(err => { /* ... */ })
  ```

Example: `addUser` calls `const allUsers = await getUsers()` — if `getUsers` rejects, the `addUser` async function will also reject unless it catches the error. If you want `addUser` to recover, wrap the `getUsers()` call in try/catch and provide a fallback (e.g., `[]`) or rethrow with more context.

## Alternatives
- Return an empty array on error (silently hide failure):
  ```ts
  } catch (e) {
    console.error(...)
    return []
  }
  ```
- Return an HTTP response shape (e.g., `json({ error: ... })`) — only do this if the function is intended as an HTTP route response. That would change the return shape and require changing callers and types.

## Recommendation
- Keep `Promise<User[]>` as the declared return type.
- Make sure callers handle rejection with try/catch (or change the function to return a safe fallback like `[]` if you prefer not to propagate errors).
- If you want, I can:
  - Add the explicit return type `: Promise<User[]>` to the `getUsers` declaration.
  - Add try/catch around `getUsers()` in `addUser` and provide a fallback or better error message. Which would you like me to do?