<!-- .github/copilot-instructions.md - guidance for AI coding agents -->
# Copilot guidance for this repo

This is a small SolidJS + Vinxi example app focused on server-side data preloading and simple storage. Keep guidance concrete and specific to this codebase.

- Project root commands
  - dev: `pnpm dev` (runs `vinxi dev`) — starts the dev server; use for iterative work.
  - build: `pnpm build` (runs `vinxi build`).
  - start: `pnpm start` (runs `vinxi start`) for production-like serve.

- Big-picture architecture
  - Framework: SolidJS with `@solidjs/start` and `vinxi` as the meta-runner. Server entry is `src/entry-server.tsx`, client entry is `src/entry-client.tsx`, and `src/app.tsx` wires the router and layout.
  - Routing: File-based routes with `@solidjs/start/router` and `FileRoutes`. Route components live under `src/routes/` (example: `src/routes/users.tsx`).
  - Data layer: `src/lib/api.ts` exposes query functions (uses `query` from `@solidjs/router`), which call `src/lib/db.ts` that uses `unstorage` with an fs-lite driver to persist JSON under `./.data`.
  - UI: Small component tree under `src/components/` (e.g., `rootLayout.tsx`, `nav.tsx`, `showUsers.tsx`). `ShowUsers` demonstrates server-preloaded async data via `createAsyncStore(() => getUsers())`.

- Project-specific patterns and conventions
  - "use server" directive: Several functions in `src/lib/*` include a string literal "use server" — keep this intact when moving code; it indicates server-only execution for the framework.
  - Queries: `getUsers` is defined with `query(async () => ..., 'getUsers')` in `src/lib/api.ts`. Follow this pattern when adding new server-query endpoints.
  - Storage keys: `getData`/`setData` compose keys as `${collection}:${item}` and store under `./.data`. New data should follow the same key pattern.
  - Types: Shared types are in `src/types.ts` (e.g., `User`). Import with `~/types` or `~/lib/*` per tsconfig path mapping.
  - Client/server boundaries: Anything importing `unstorage` or calling `storage` is server-only. Avoid referencing `src/lib/db.ts` in purely client components unless through `query`/server endpoints.

- Useful code examples (copyable snippets)
  - Add a query endpoint:
    - See `src/lib/api.ts` for pattern: `export const getUsers = query(async () => { "use server"; ... }, 'getUsers')`
  - Read/Write storage:
    - `getData<T>(collection, item)` and `setData<T>(collection, item, data)` in `src/lib/db.ts`.

- Testing and debugging tips
  - There are no tests in the sample; use `pnpm dev` and inspect `./.data` for stored JSON. Logs appear in the terminal started by `vinxi`.
  - When changing server-only code, restart dev server if hot-reload doesn't apply.

- Files to inspect when making changes
  - `src/entry-server.tsx` — HTML document structure, server entry.
  - `src/app.tsx` — router, global providers, CSS imports.
  - `src/lib/api.ts`, `src/lib/db.ts` — data access and server endpoints.
  - `src/components/showUsers.tsx` — example of preloaded data usage (`createAsyncStore` + `getUsers`).

- Safety and scope
  - Respect the server/client boundary and the "use server" markers.
  - Avoid adding new runtime dependencies unless necessary; keep the sample minimal.

If anything in this file seems unclear or you'd like more examples (e.g., adding a POST endpoint, tests, or a CI job), tell me what to add and I will iterate.
