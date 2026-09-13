import { useParams } from "react-router-dom";
import { useNotePageData } from "@/hooks/useNotePageData.hook";
import { useNotePage } from "@/stores/notePage.store";
import LoadingPage from "./LoadingPage";
import NoteEditorHeader from "./NoteEditorHeader";
import NoteEditorMain from "./NoteEditorMain";

function NotePage() {
	const { showLoadingPage } = useNotePage();
	const { id } = useParams();
	useNotePageData(Number(id));
	return (
		<>
			{showLoadingPage && <LoadingPage />}

			<NoteEditorHeader />

			<NoteEditorMain />
		</>
	);
}

export default NotePage;
