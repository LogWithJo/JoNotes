import { create } from "zustand";
import { devtools } from "zustand/middleware";

export interface AddNoteDialogData {
  category: string;
  setCategory: (newCategory: string) => void;
  categoriesList: string[];
  addCategory: (newCategory: string) => void;
  isAddCategoryOpen: boolean;
  setIsAddCategoryOpen: (trigger: boolean) => void;
  resetForm: () => void;
}

export const useAddNoteDialogStore = create<AddNoteDialogData>()(
  devtools((set) => ({
    category: "",
    setCategory: (newCategory) => set({ category: newCategory }),

    categoriesList: ["work", "personal"],
    addCategory: (newCategory) =>
      set((state) => {
        const formatted = newCategory.trim().toLowerCase();
        if (!formatted || state.categoriesList.includes(formatted)) {
          return state; // No state change if empty or already exists
        }
        return { categoriesList: [...state.categoriesList, formatted] };
      }),

    isAddCategoryOpen: false,
    setIsAddCategoryOpen: (trigger) => set({ isAddCategoryOpen: trigger }),

    resetForm: () =>
      set({
        category: "",
        isAddCategoryOpen: false,
      }),
  })),
);