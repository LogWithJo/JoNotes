import { configureStore } from "@reduxjs/toolkit";
import AuthorizationReducer from "./auth.slice";
import NoteReducer from "./notePage.slice";
import NotesRecucer from "./notes.slice";
import UIReducer from "./ui.slice";

export const store = configureStore({
	reducer: {
		note: NoteReducer,
		authorization: AuthorizationReducer,
		notes: NotesRecucer,
		ui: UIReducer,
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
