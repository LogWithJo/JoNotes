import { useEffect } from "react";
import { useNotePage } from "@/stores/notePage.store";
import { useNotesStore } from "@/stores/notes.store";

export function useNotePageData(id: number) {
  const {  editNote } = useNotesStore();
  const {  title, content, setIsSaving } = useNotePage();


  // save the note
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
