# Scratchpad — JoNotes current state

## 1 Current State

The app is in the middle of a real refactor from a local, demo-style notes app into a backend-backed, authenticated note workspace. The main concentration is around the note flow, auth flow, and shared state typing:

- `src/App.tsx` and `src/Layout.tsx` are defining the app routing and shell layout.
- `src/pages/Login/LoginPage.tsx` plus the query layer in `src/queries/queries.ts` are wiring in the JWT login flow (`/auth/continue` / user persistence via Zustand).
- `src/pages/main/NotesAppHomePage.tsx`, `src/pages/main/NotesGrid.tsx`, and `src/components/AppSidebar.tsx` are the main note dashboard and category sidebar experience.
- `src/pages/Note/NotePage.tsx` and the note editor components are being refactored around server-backed updates and save/navigation behavior.
- `src/stores/notes.store.ts`, `src/stores/addNoteDialog.store.ts`, and `src/lib/type.ts` are being aligned with a backend-driven `NoteType` shape that includes `createdAt`, `updatedAt`, `userId`, instead of the older local `date`-based shape.
- `src/lib/fetchingFunc.ts` and `src/schemas/src.ts` are the API contract layer, using Zod validation to parse note/auth responses from the backend.

The immediate work is not stylistic-only; it is a structural migration to a typed, query-driven architecture with real API data. Recent terminal evidence shows the refactor is still incomplete: `npm run build` currently fails with 16 TypeScript errors, mainly from mismatched note models and dialog-store state.

### Build/terminal issues currently visible

- `NoteType` is inconsistent across the app: some places expect `date`, while the backend schema expects `createdAt` and `updatedAt`.
- `src/stores/addNoteDialog.store.ts` does not contain the fields used in `src/hooks/useAddNoteDialogOnSumbit.hook.ts` (`title`, `setTitle`, `setTitleError`, `toggleIsOpen`).
- `NotesGrid` and `NotesAppHomePage` assume `notes` is an array, but the current fetch/store types are inconsistent with that assumption.
- `NotePage.tsx` has unused destructured values from `useUpdateNoteuseQuery` and is still using a rough save flow with navigation and error handling not fully finished.

## 2 Immediate Next Steps

- [ ] Unify the note model across the app by standardizing on the backend contract: `id`, `title`, `content`, `category`, `isPin`, `userId`, `createdAt`, `updatedAt`.
- [ ] Remove legacy `date` field usage from `src/stores/notes.store.ts`, `src/lib/constants.ts`, `src/components/Portal.tsx`, and `src/components/Toast.tsx`.
- [ ] Fix `src/stores/addNoteDialog.store.ts` to include the actual form state used by the add-note dialog and hook, matching the UI flow in `useAddNoteDialogOnSubmit`.
- [ ] Update `src/hooks/useAddNoteDialogOnSumbit.hook.ts` to consume the corrected store shape and preserve expected behavior for duplicate title validation, category resets, and redirect to the edited note.
- [ ] Reconcile the query/store/data flow so `useGetNotesuseQuery`, `useNotesStore`, `NotesGrid`, and `NotesHomePage` all operate on the same `NoteType[]` contract.
- [ ] Fix the note editor save flow in `src/pages/Note/NotePage.tsx` by removing unused variables and making save + redirect + reset logic explicit and consistent.
- [ ] Verify all API routes in `src/lib/fetchingFunc.ts` and `src/queries/queries.ts` match the backend contract (`/notes`, `/api/notes/:id`, etc.) and ensure login/token guards are consistent.
- [ ] Check auth flow and redirects so unauthenticated users are sent to `/login` before note queries run.
- [ ] Run a full build and lint pass after the type fix, then sweep any remaining UI or styling inconsistencies in the note editor and dashboard.
- [ ] Decide whether to keep the local Zustand note store for optimistic UI or fully move the app to query-driven state for all create/update/delete actions.

## 3 The Big Picture

This project is clearly moving toward a more production-ready personal notes product: an authenticated, API-backed app with proper type safety, persistent note storage, category filters, pinning, language/theme support, and a cleaner user workflow. The broader goal is to turn the current React/Vite note app from a local prototype into a polished SaaS-style note workspace where data lives on the backend, the frontend behaves like a real client app, and the UI remains consistent across login, dashboard, sidebar, editor, and settings experiences.

In short: the app is trying to evolve from a single-user local notes demo into a full “JoNotes” experience with login, persistent notes, robust state contracts, and a modern architecture built around React Query, Zustand, and backend validation rather than ad hoc local state.
