# API endPoints + Actions

## Post
1. register => auth/register
2. login => auth/login
3. notes (new note) => /notes

## Get
4. notes + sorts  => /notes?sort
5. note => /notes/:id

## Patch
6. pin => /notes/:id/pin
7. edit => /notes/:id

## Delete
8. delete => notes/:id

--------------------------------

# Current Stores

## addNoteDialog.store.ts
1. post new note

## auth.store.ts & login.store.ts
2. login
3. register

## notePage.store.ts
4. patch note by id
5. get note by it

## notes.store.ts
6. delete 
7. get notes + sorts
8. patch pin notes

--------------------------------

# New Plan Stores
## api/client.ts
1. centralized HTTP client — attach auth token, handle errors, base URL
2. token helpers: `saveToken`, `loadToken`, `clearToken`

## store/index.ts & store/hooks.ts
1. `configureStore` combining slices and middleware
2. typed hooks: `useAppDispatch`, `useAppSelector`

## auth.slice.ts
1. `login` => auth/login (createAsyncThunk)
2. `register` => auth/register (createAsyncThunk)
3. store `token` and `user` state, `isAuthenticated`
4. `restoreAuth` from localStorage on app init

## notes.slice.ts
1. `createNote` => POST /notes (createAsyncThunk)
2. `fetchNotes` => GET /notes?sort (createAsyncThunk)
3. `fetchNote` => GET /notes/:id (createAsyncThunk)
4. `updateNote` => PATCH /notes/:id (createAsyncThunk)
5. `pinNote` => PATCH /notes/:id/pin (createAsyncThunk, optimistic update)
6. `deleteNote` => DELETE /notes/:id (createAsyncThunk, optimistic update)
7. optional: `createEntityAdapter` for normalized notes + selectors
8. support query params (page, sort, filter) in thunks for cache separation

## ui.slice.ts
1. `addNoteDialog` open/close (replaces `addNoteDialog.store.ts`)
2. editor draft state (optional cross-page persistence)
3. global `isLoading` / `isSaving` flags and per-operation statuses
4. toasts / notification queue (replace `NotifactionPortal` usage)

## Migration mapping (current -> new)
- `addNoteDialog.store.ts` -> `ui.slice.ts`
- `auth.store.ts` & `Login.store.ts` -> `auth.slice.ts` + `auth` thunks
- `notePage.store.ts` -> `notes.slice.ts` (server) + `ui.slice.ts` (draft)
- `notes.store.ts` -> `notes.slice.ts` (list, pin, delete, sorts)

Use `src/api/client.ts` for all HTTP calls from thunks to keep side-effects centralized and testable.

