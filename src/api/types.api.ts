type api_methods_line = {
	value: "GET" | "POST" | "DELETE" | "PATCH";
	requiresBody: boolean;
};
interface TAPI_METHODS {
	get: api_methods_line;
	post: api_methods_line;
	patchNote: api_methods_line;
	patchPin: api_methods_line;
	delete: api_methods_line;
}

export interface LoginResponse {
	token: string;
	user: { id: number; email: string };
}

export const API_Methods: TAPI_METHODS = {
	get: { value: "GET", requiresBody: false },
	post: { value: "POST", requiresBody: true },
	delete: { value: "DELETE", requiresBody: false },
	patchNote: { value: "DELETE", requiresBody: true },
	patchPin: { value: "PATCH", requiresBody: false },
} as const;

export type API_Methods = (typeof API_Methods)[keyof typeof API_Methods];

export interface CreateNoteParams {
	title: string;
	category: string;
	content?: string;
}

export type Param = CreateNoteParams & { token: string };

export interface fetchNoteParams {
	noteId: number;
	token: string;
}

export type updateNoteParams = CreateNoteParams & fetchNoteParams;
