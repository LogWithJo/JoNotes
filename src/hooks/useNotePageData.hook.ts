import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useNotePage } from "@/stores/notePage.store";
import { useNotesStore } from "@/stores/notes.store";

export function useNotePageData(id: number) {
	const { notes, editNote } = useNotesStore();
	const navigate = useNavigate();
	const { loadNote, title, content, setIsSaving } = useNotePage();

	// render the note at the page start only
	useEffect(() => {
		const [note] = notes.filter((note) => note.id === id) || null;
		if (!note) {
			navigate(`/note/all`);
			return;
		}
		const load = () => loadNote(note);
		load();
	}, [id, navigate, notes, loadNote]);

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
