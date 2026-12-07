/** biome-ignore-all assist/source/organizeImports: <explanation> */
import type { NoteType } from "@/lib/type";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
export interface TNotePage {
	showLoadingPage: boolean;
	title: string;
	content: string;
	isSaving: boolean;
	category: string

	setTitle: (title: string) => void;
	setLoadingPage: (toggle: boolean) => void;
	setContent: (content: string) => void;
	setIsSaving: (isSaving: boolean) => void;

	loadNote: (note: NoteType) => void;
	reset: () => void;
}

export const useNotePage = create<TNotePage>()(
	devtools(
		persist(
			(set) => ({
				showLoadingPage: false,
				title: "",
				category: "",
				content: "",
				isSaving: false,

				setTitle: (title) => set({ title }),

				setLoadingPage: (toggle) => {
					set({ showLoadingPage: toggle });
					const time = setTimeout(() => {
						set({ showLoadingPage: false });
					}, 1000);
					return () => {
						clearTimeout(time);
					};
				},
				setContent: (content) => set({ content }),
				setIsSaving: (isSaving) => set({ isSaving }),

				loadNote: (note) =>
					set({
						title: note.title,
						content: note.content,
						category: note.category,
						isSaving: false,
					}),

				reset: () =>
					set({
						title: "",
						content: "",
						category: "",
						isSaving: false,
					}),
			}),
			{ name: "NotePage-storage" },
		),
	),
);
