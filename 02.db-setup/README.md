# simple-intro

## Change log

### 03.api-setup
- Add file `lib/api.ts`
- `import type { User } from "~/types"`
- `import { query } from "@solidjs/router"`
- `import { getData } from "~/lib/data"`
- Add `query` `getAllUsers`

### 02.db-setup

- Add package `unstorage`.
- Add `types.ts`
- Add `lib/db.ts`

### 01.basic-setup

- Delete `components/Counter.css`
- Delete `components/Counter.tsx`
- Add `rootLayout.tsx`
- Add `nav.tsx`
- Add `dev.css`
- Add new `app.css`

- `rootLayout.tsx`
  - import and render `<Nav>`
  - Update title: `<Title>simple-intro</Title>`
  - Add `<Link>` for Bootstrap


- `app.tsx`
  - Delete `<a>` tags
  - Delete all code inside `root={delete code in here}` and replace with `<RootLayout>`
  - Import `dev.css`
  - Import `<RootLayout>`
  - Add `<MetaProvider>`
  - Add `<Title>`
  - Add `<Link>` for Bootstrap above import of `app.css`

- `routes/index.tsx`
  - Delete import of `Title` and `Counter`
  - Rename from `index.tsx` to `(home).tsx`
  - Delete all code inside of `<main>`.
  - Add <h1>Home</h1>
  - TEST

