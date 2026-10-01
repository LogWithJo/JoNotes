import { createSlice } from "@reduxjs/toolkit";
import { actions } from "@/api/client";
import type { NoteType } from "@/lib/type";

interface NotesState {
	notes: NoteType[];
	activeNote: NoteType;
}

const initialState: NotesState = {
	notes: [],
	activeNote: {} as NoteType,
};

const NotesSlice = createSlice({
	name: "Notes",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(actions.createNote.fulfilled, (state, action) => {
				state.notes.push(action.payload);
			})
			.addCase(actions.fetchNotes.fulfilled, (state, action) => {
				state.notes = action.payload;
			})
			.addCase(actions.fetchNote.fulfilled, (state, action) => {
				state.activeNote = action.payload;
			})
			.addCase(actions.updateNote.fulfilled, (state, action) => {
				const updatedNote = action.payload;
				const index = state.notes.findIndex(
					(note) => note.id === updatedNote.id,
				);
				if (index !== -1) {
					state.notes[index] = updatedNote;
				}
			})
			.addCase(actions.deleteNote.fulfilled, (state, action) => {
				const deletedNoteId = action.payload.noteId;
				state.notes = state.notes.filter((note) => note.id !== deletedNoteId);
			})
			.addCase(actions.pinNote.fulfilled, (state, action) => {
				const pinnedNoteId = action.payload.noteId;
				const index = state.notes.findIndex((note) => note.id === pinnedNoteId);
				if (index !== -1) {
					state.notes[index] = { ...state.notes[index], isPin: true };
				}
			});
	},
});

// const {}= NotesSlice.actions;

export default NotesSlice.reducer;
