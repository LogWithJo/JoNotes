import { useSelector } from "react-redux";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import LoginPage from "./pages/Login/LoginPage";
import NotesHomePage from "./pages/main/NotesAppHomePage";
import NoteEditorPage from "./pages/Note/NotePage";
import type { RootState } from "./stores/store";

export function App() {
	const { isAuthenticated } = useSelector(
		(state: RootState) => state.authorization,
	);

	return (
		<Routes>
			{!isAuthenticated ? (
				<Route index element={<Navigate to={"/login"} replace />} />
			) : (
				<Route index element={<Navigate to={"/notes/all"} replace />} />
			)}
			<Route path="/login" element={<LoginPage />} />
			<Route
				path="/notes/:category"
				element={
					<Layout>
						<NotesHomePage />
					</Layout>
				}
			/>

			<Route path="/note/:id" element={<NoteEditorPage />} />
		</Routes>
	);
}

export default App;
