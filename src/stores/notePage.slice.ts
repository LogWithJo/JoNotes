import { createSlice } from "@reduxjs/toolkit";
import { actions } from "@/api/client";
import type { NoteType } from "@/lib/type";

export const State = {
	login: "login",
	register: "register",
} as const;
export type State = (typeof State)[keyof typeof State];

export interface NoteSliceState {
	notes: NoteType[];
	state: State;
	email: string;
	password: string;
}

const initialState: NoteSliceState = {
	state: State.login,
	email: "",
	password: "",
};

export const NotesSlice = createSlice({
	name: "Notes",
	initialState,
	reducers: {
		setState: (state, action) => {
			state.state = action.payload;
		},
		setEmail: (state, action) => {
			state.email = action.payload;
		},
		setPassword: (state, action) => {
			state.password = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(actions.createNote.fulfilled, (state, action) => {
				state.notes.push(action.payload);
			})
			.addCase(actions.fetchNotes.fulfilled, (state, action) => {
				state.notes = action.payload;
			});
	},
});

export const { setState, setEmail, setPassword } = NotesSlice.actions;
export default NotesSlice.reducer;

/*
1. `createNote` => POST /notes (createAsyncThunk)
2. `fetchNotes` => GET /notes?sort (createAsyncThunk)
3. `fetchNote` => GET /notes/:id (createAsyncThunk)
4. `updateNote` => PATCH /notes/:id (createAsyncThunk)
5. `pinNote` => PATCH /notes/:id/pin (createAsyncThunk, optimistic update)
6. `deleteNote` => DELETE /notes/:id (createAsyncThunk, optimistic update)
7. optional: `createEntityAdapter` for normalized notes + selectors
8. support query params (page, sort, filter) in thunks for cache separation
*/
