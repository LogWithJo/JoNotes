import { createAsyncThunk } from "@reduxjs/toolkit";
import { FETCH_URL } from "@/lib/constants";
import type { AuthFields, NoteType } from "@/lib/type";
import {
	API_Methods,
	type CreateNoteParams,
	type fetchNoteParams,
	type LoginResponse,
	type Param,
	type updateNoteParams,
} from "./types.api";

function getReqData(
	method: API_Methods,
	token?: string,
	createNoteParams?: CreateNoteParams,
	AuthData?: AuthFields,
) {
	return {
		method: method.value,
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		...(method.requiresBody && {
			body: JSON.stringify(createNoteParams || AuthData),
		}),
	};
}

async function request<T>(url: string, options: RequestInit): Promise<T> {
	const response = await fetch(url, options);

	if (!response.ok) {
		throw new Error(`Request failed: ${response.status}`);
	}

	return response.json();
}

export const actions = {
	createNote: createAsyncThunk(
		"notes/createNote",
		async (data: Param): Promise<NoteType> => {
			const { token, ...noteData } = data;
			return request(
				`${FETCH_URL}notes`,
				getReqData(API_Methods.post, token, noteData),
			);
		},
	),
	fetchNotes: createAsyncThunk(
		"notes/fetchNotes",
		async (token: string): Promise<NoteType[]> =>
			request(`${FETCH_URL}notes`, getReqData(API_Methods.get, token)),
	),
	fetchNote: createAsyncThunk(
		"notes/fetchNote",
		async (data: fetchNoteParams): Promise<NoteType> =>
			request(
				`${FETCH_URL}notes/${data.noteId}`,
				getReqData(API_Methods.get, data.token),
			),
	),
	updateNote: createAsyncThunk(
		"notes/updateNotes",
		async (data: updateNoteParams): Promise<NoteType> => {
			const { noteId, token, ...noteData } = data;
			return request(
				`${FETCH_URL}notes/${noteId}`,
				getReqData(API_Methods.patchNote, token, noteData),
			);
		},
	),
	pinNote: createAsyncThunk(
		"notes/pinNote",
		async (data: fetchNoteParams): Promise<{ noteId: number }> => {
			request(
				`${FETCH_URL}notes/${data.noteId}/pin`,
				getReqData(API_Methods.patchPin, data.token),
			);
			return { noteId: data.noteId };
		},
	),
	deleteNote: createAsyncThunk(
		"notes/deleteNote",
		async (
			data: fetchNoteParams,
		): Promise<{ success: boolean; noteId: number }> => {
			const response: { success: boolean } = await request(
				`${FETCH_URL}notes/${data.noteId}`,
				getReqData(API_Methods.delete, data.token),
			);

			return { success: response.success, noteId: data.noteId };
		},
	),
	login: createAsyncThunk(
		"auth/login",
		async (data: AuthFields): Promise<LoginResponse> =>
			request(
				`${FETCH_URL}/auth/register`,
				getReqData(API_Methods.post, undefined, undefined, data),
			),
	),
	register: createAsyncThunk("auth/register", async (data: AuthFields) =>
		request(
			`${FETCH_URL}/auth/login`,
			getReqData(API_Methods.post, undefined, undefined, data),
		),
	),
};
