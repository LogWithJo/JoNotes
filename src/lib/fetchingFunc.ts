/** biome-ignore-all assist/source/organizeImports: <explanatio> */
import { AuthResponseSchema, type NotesResponse } from "@/schemas/src";
import { NotesSchema } from "./../schemas/src";
import type { AuthUserData, NoteApiDataRequest, NoteType, token } from "./type";
import z from 'zod';

const fetchUrl = "https://jo-notes-backend-g3ui60yiv-ya53114808-1327s-projects.vercel.app";

export async function togglePinnedNote(
	token: token,
	noteId: Pick<NoteType, "id">,
) {
	const response = await fetch(`${fetchUrl}/api/notes/${noteId}/togglePinned`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
	});

	if (!response.ok) {
		throw new Error(`Failed to toggle pinned note ${response.status}`);
	}

	return response.json();
}

export async function toggleNote(token: token, noteId: Pick<NoteType, "id">) {
	const response = await fetch(`${fetchUrl}/api/notes/${noteId}/toggle`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
	});

	if (!response.ok) {
		throw new Error(`Failed to toggle note ${response.status}`);
	}

	return response.json();
}

export async function deleteNote(token: token, noteId: Pick<NoteType, "id">) {
	const response = await fetch(`${fetchUrl}/api/notes/${noteId}`, {
		method: "DELETE",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
	});

	if (!response.ok) {
		throw new Error("Failed to delete note");
	}

	return response.json();
}

export async function createNote(token: token, noteData: NoteApiDataRequest) {
	const response = await fetch(`${fetchUrl}/notes`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify(noteData),
	});

	if (!response.ok) {
		throw new Error("Failed to create note");
	}
	const rawData = await response.json();

	return NotesSchema.parse(rawData);
}

export async function getNote(token: token, noteId: number) {
	const response = await fetch(`${fetchUrl}/notes/${noteId}`, {
		method: "GET",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
	});

	if (!response.ok) {
		throw new Error("Failed to fetch note");
	}

	const rawData = await response.json();
	return NotesSchema.parse(rawData);
}

export async function getNotes(token: token): Promise<NotesResponse> {
	const response = await fetch(`${fetchUrl}/notes`, {
		method: "GET",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
	});

	if (!response.ok) {
		throw new Error("Failed to fetch notes");
	}

	const rawData = await response.json();
	const NotesSchemaList = z.array(NotesSchema);
	return NotesSchemaList.parse(rawData);
}

export async function loginUser(userData: AuthUserData) {
	
	const response = await fetch(`${fetchUrl}/auth/continue`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(userData),
	});

	if (!response.ok) {
		throw new Error("Failed to login user", { cause: response.status });
	}

	const rawData = await response.json();
	console.log(rawData);

	return AuthResponseSchema.parse(rawData);
}


export async function updateNote(token: token, noteId: number, newData: { title: string, content?: string, category: string}) {
	const response = await fetch(`${fetchUrl}/notes/${noteId}`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify(newData)
	})

	if (!response.ok) {
		throw new Error("Failed to fetch notes");
	}

	const rawData = await response.json();
	return NotesSchema.parse(rawData);

}