import { createSlice } from "@reduxjs/toolkit";
import { SORT } from "@/lib/constants";
import type { SortTypes } from "@/lib/type";

interface UIState {
	language: string;
	isLoading: boolean;
	errorMsg: string | null;
	error: string | null;
	newNoteTitle: string | null;
	newNoteContent: string | null;
	newNoteCategory: string | null;
	singleNoteTitle: string | null;
	signleNoteContent: string | null;
	isDialogOpen: boolean;
	isAddCategoryDialogOpen: boolean;
	isPortalOpen: boolean;
	sortedBy: SortTypes;
	categories: string[];
	searchText: string;
}

const initialState: UIState = {
	language: "en",
	isLoading: false,
	errorMsg: null,
	error: null,
	singleNoteTitle: null,
	signleNoteContent: null,
	newNoteTitle: null,
	newNoteContent: null,
	newNoteCategory: null,
	isDialogOpen: false,
	isAddCategoryDialogOpen: false,
	isPortalOpen: false,
	sortedBy: SORT.az,
	categories: ["work", "personal"],
	searchText: "",
};

const UISlice = createSlice({
	name: "ui",
	initialState,
	reducers: {
		setLoading(state, action) {
			state.isLoading = action.payload;
		},
		setError(state, action) {
			state.error = action.payload;
		},
		setNewNoteTitle(state, action) {
			state.newNoteTitle = action.payload;
		},
		setNewNoteContent(state, action) {
			state.newNoteContent = action.payload;
		},
		setNewNoteCategory(state, action) {
			state.newNoteCategory = action.payload;
		},
		setIsDialogOpen(state, action) {
			state.isDialogOpen = action.payload;
		},
		setIsAddCategoryDialogOpen(state, action) {
			state.isAddCategoryDialogOpen = action.payload;
		},
		setSingleNoteTitle(state, action) {
			state.singleNoteTitle = action.payload;
		},
		setSingleNoteContent(state, action) {
			state.signleNoteContent = action.payload;
		},
		loadSingleNote(state, action) {
			state.singleNoteTitle = action.payload.title;
			state.signleNoteContent = action.payload.content;
		},
		resetSingleNote(state) {
			state.singleNoteTitle = null;
			state.signleNoteContent = null;
		},
		toggleLanguage(state, action) {
			state.language = action.payload;
		},
		toggleIsPortalOpen(state, action) {
			state.isPortalOpen = action.payload;
		},
		setSortedBy(state, action) {
			state.sortedBy = action.payload;
		},
		addNewCategory(state, action) {
			state.categories = [...new Set([...state.categories, ...action.payload])];
		},
		updateSearchText(state, action) {
			state.searchText = action.payload;
		},
	},
});

export const {
	setLoading,
	setError,
	setNewNoteTitle,
	setNewNoteContent,
	setNewNoteCategory,
	setIsDialogOpen,
	setIsAddCategoryDialogOpen,
} = UISlice.actions;
export default UISlice.reducer;
