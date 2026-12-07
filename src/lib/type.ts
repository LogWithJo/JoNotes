import type { Languages, SORT } from "./constants";

export interface NoteType {
  category: string;
  content: string;
  createdAt: string;
  id: number;
  isPin: boolean;
  title: string;
  updatedAt: string;
  userId: number
}

export interface UserData {
  token: string;
  user: {
    id: number;
    email: string;
    name: string | null;
    avatar: null;
  };
}

export interface AuthUserData {
  email: string;
  password: string;
}

export interface NoteApiDataRequest {
  title: NoteType["title"];
  content?: NoteType["content"];
  category: NoteType['category'];
}

export type token = string;

export type AvailableLang = (typeof Languages)[number];

export type SortTypes = (typeof SORT)[keyof typeof SORT];
export interface NotesStore {
  language: AvailableLang;
  toggleLanguage: (newLang: AvailableLang) => void;
  lastDeletedNote: NoteType | null;
  setLastDeletedNote: (note: NoteType | null) => void;
  isDeleteNotePortalOpen: boolean;
  toggleIsDeleteNotePortalOpen: (toggle: boolean) => void;
  isErrorPortalOpen: boolean;
  toggleIsErrorPortalOpen: (toggle: boolean) => void;
  sortedBy: SortTypes;
  notes: NoteType[];
  categories: string[];
  searchText: string;
  setSortedBy: (sortedBy: SortTypes) => void;
  addNewCategory: (category: string[]) => void;
  updateSearchText: (newVal: string) => void;
  createNewNote: (
    title: string,
    category: string,
    content?: string,
    id?: number,
    date?: number,
    isPin?: boolean,
  ) => void;
  deleteNote: (id: number) => void;
  editNote: (id: number, title: string, content: string) => void;
  togglePin: (id: number) => void;
}
