import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNotePage } from "@/stores/notePage.store";
import { useNotesStore } from "@/stores/notes.store";
import type { RootState } from "@/stores/store";

export function useNotePageData(id: number) {
	const { editNote } = useNotesStore();
	const { token } = useSelector((state: RootState) => state.authorization);
	const { loadNote, title, content, setIsSaving } = useNotePage();

	// render the note at the page start only
	useEffect(() => {
		const run = async () => {
			const req = await fetch(
				`https://jonotes-production.up.railway.app/notes/${id}`,
				{
					method: "GET",
					headers: {
						Authorization: `Bearer ${token}`,
					},
				},
			);

			const res = await req.json();

			if (!req.ok) return;

			console.log(res);
			loadNote(res);
		};

		run();
	}, [id, loadNote, token]);

	// save the notes dynamic
	useEffect(() => {
		const time1 = setTimeout(() => {
			setIsSaving(true);
		}, 1000);
		const time2 = setTimeout(() => {
			setIsSaving(false);
			if (title.trim().length === 0 && content.trim().length === 0) return;
			editNote(id, title || content.split(" ")[0].slice(0, 9), content);
		}, 2000);
		return () => {
			clearTimeout(time1);
			clearTimeout(time2);
		};
	}, [title, content, editNote, id, setIsSaving]);
}
