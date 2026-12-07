/** biome-ignore-all assist/source/organizeImports: <explanation> */
import { useGetNoteuseQuery, useUpdateNoteuseQuery } from "@/queries/queries";
import { useNotePage } from "@/stores/notePage.store";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LoadingPage from "./LoadingPage";
import NoteEditorHeader from "./NoteEditorHeader";
import NoteEditorMain from "./NoteEditorMain";

function NotePage() {
	const { showLoadingPage, loadNote, title, content, category, reset } =
		useNotePage();
	const { id } = useParams();
	const navigate = useNavigate();
	const {
		data: noteData,
		isLoading: isFetchingNoteLoading,
		isError: isFetchingNoteError,
	} = useGetNoteuseQuery(Number(id));

	useEffect(() => {
		console.log(noteData);
		console.log(isFetchingNoteError);
		if (isFetchingNoteError) {
			navigate("/notes/all");
			throw new Error("error");
		}
		if (!noteData) {
			navigate("/notes/all");
			throw new Error("error");
		}
		loadNote(noteData);
	}, [navigate, loadNote, noteData, isFetchingNoteError]);

	const { mutate } = useUpdateNoteuseQuery();

	function save() {
		mutate(
			{ noteId: Number(id), title, content, category: category },
			{
				onSuccess: () => {
					navigate("/notes/all");
					reset();
				},
				onError: () => {
					throw new Error("error");
				},
			},
		);
	}
	return (
		<>
			{(isFetchingNoteLoading || showLoadingPage) && <LoadingPage />}

			<NoteEditorHeader onSave={save} />

			<NoteEditorMain />
		</>
	);
}

export default NotePage;
