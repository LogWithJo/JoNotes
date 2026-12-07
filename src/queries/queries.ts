import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createNote,
	deleteNote,
	getNote,
	getNotes,
	loginUser,
	toggleNote,
	togglePinnedNote,
	updateNote,
} from "@/lib/fetchingFunc";
import { queryKeys } from "@/lib/queryKeys";
import type {
	AuthUserData,
	NoteApiDataRequest,
	NoteType,
	token,
} from "@/lib/type";
import { useUserData } from "@/stores/UserData.store";

export const useLoginuseQuery = () => {
	const queryClient = useQueryClient();
	const userDataStore = useUserData();
	return useMutation({
		mutationKey: queryKeys.auth.login,
		mutationFn: (LoginUserData: AuthUserData) => loginUser(LoginUserData),
		onSuccess: (data) => {
			userDataStore.updateUserData(data);
			queryClient.invalidateQueries({ queryKey: queryKeys.notes.notes });
		},
		onError: (error) => {
			console.log(error);
		},
	});
};

export const useGetNotesuseQuery = () => {
	const token = useUserData((state) => state.userData?.token);
	if (!token) {
		throw new Error(`Token is undefined ${token}`);
	}
	return useQuery({
		queryKey: queryKeys.notes.all(token),
		queryFn: () => getNotes(token),
		enabled: !!token,
	});
};

export const useGetNoteuseQuery = (noteId: number) => {
	const token = useUserData((state) => state.userData?.token);
	return useQuery<NoteType>({
		queryKey: queryKeys.note(noteId),
		queryFn: () => {
			if (!token) {
				throw new Error("error");
			}
			return getNote(token, noteId);
		},
	});
};

export const useCreateNoteuseQuery = () => {
	const token = useUserData((state) => state.userData?.token);
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (noteData: NoteApiDataRequest) => {
			if (!token) {
				throw new Error(`Token is undefined ${token}`);
			}
			return createNote(token, noteData);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.notes.notes });
		},
	});
};

export const useDeleteNoteuseQuery = (
	token: token,
	noteId: Pick<NoteType, "id">,
) => {
	return useQuery({
		queryKey: ["deleteNote", noteId],
		queryFn: () => deleteNote(token, noteId),
	});
};

export const useToggleNoteuseQuery = (
	token: token,
	noteId: Pick<NoteType, "id">,
) => {
	return useQuery({
		queryKey: ["toggleNote", noteId],
		queryFn: () => toggleNote(token, noteId),
	});
};

export const useTogglePinnedNoteuseQuery = (
	token: token,
	noteId: Pick<NoteType, "id">,
) => {
	return useQuery({
		queryKey: ["togglePinnedNote", noteId],
		queryFn: () => togglePinnedNote(token, noteId),
	});
};

export const useUpdateNoteuseQuery = () => {
	const queryClient = useQueryClient();
	const token = useUserData((state) => state.userData?.token);
	return useMutation({
		mutationFn: (newData: {
			noteId: number;
			title: string;
			content: string;
			category: string;
		}) => {
			if (!token) {
				throw new Error(`Token is undefined ${token}`);
			}
			return updateNote(token, newData.noteId, {
				title: newData.title,
				category: newData.category,
				content: newData.content,
			});
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.notes.notes });
		},
	});
};
