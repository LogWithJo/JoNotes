import { StickyNoteIcon } from "lucide-react";
import { useLoginStore } from "@/stores/Login.store";

export default function ErorrMsg() {
	const { errorMsg, showError } = useLoginStore();

	if (!showError || !errorMsg) {
		return null;
	}

	return (
		<div className="rounded-xl flex items-center gap-2 border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
			<StickyNoteIcon />
			{errorMsg}
		</div>
	);
}
