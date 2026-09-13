import { ArrowLeft, PlusIcon } from "lucide-react";
import { useEffect } from "react";
import { useHotkeys } from "react-hotkeys-hook";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { useLang } from "@/hooks/hooks";
import { useAddCategoryFieldData } from "@/hooks/useAddCategoryFieldData.hook";
import { Commands, Languages } from "@/lib/constants";
import { getCommands, getHotKey } from "@/lib/utils";
import { useAddNoteDialogStore } from "@/stores/addNoteDialog.store";
import { useAuthStore } from "@/stores/auth.store";
import { CategorySelect } from "./CategorySelect";

export default function AddNoteDialog() {
	const { t } = useTranslation();
	return (
		<TooltipProvider>
			<Tooltip>
				<TooltipTrigger>
					<AddDialog />
				</TooltipTrigger>
				<TooltipContent>
					<p className="flex items-center gap-2">
						{t("Tooltips.newNote")}
						<kbd className="pointer-events-none inline-flex h-7 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[17px] font-medium text-muted-foreground">
							{getCommands(Commands.NEWNOTE_COMMAND)}
						</kbd>
					</p>
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
}

function AddDialog() {
	const { t } = useTranslation();
	const { token } = useAuthStore();
	function trans(direction: string) {
		const text = t(`Header.addNoteDialog.${direction}`);
		return text;
	}
	const navigate = useNavigate();
	const {
		title,
		category,
		setTitle,
		titleError,
		isOpen,
		isAddCategoryOpen,
		toggleIsOpen,
		submit,
		setCategory,
		setTitleError,
		setSubmit,
	} = useAddNoteDialogStore();

	const { lang } = useLang();

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		if (!submit) return;

		const run = async () => {
			const req = await fetch(
				"https://jonotes-production.up.railway.app/notes",
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`,
					},
					body: JSON.stringify({ title: title, category: category }),
				},
			);

			const res = await req.json();

			console.log(res);

			setSubmit(false);
			setTitle("");
			setCategory("");
			toggleIsOpen(false);
			setTitleError(null);
			// navigate(`/note/${res.id}`);
		};
		run();
	}, [submit]);

	useHotkeys(getHotKey(Commands.NEWNOTE_COMMAND), (e) => {
		e.preventDefault();
		toggleIsOpen(true);
	});

	return (
		<Dialog
			open={isOpen}
			onOpenChange={(e) => {
				toggleIsOpen(e);
			}}
		>
			<DialogTrigger asChild>
				<Button>
					<PlusIcon className="size-4" />
					<span className="hidden md:block">{trans("toggleButton")}</span>
				</Button>
			</DialogTrigger>
			<DialogContent showCloseButton={false}>
				<DialogTitle className="sr-only">{trans("title")}</DialogTitle>
				<DialogDescription className="sr-only">
					{trans("description")}
				</DialogDescription>
				<form
					onSubmit={(e) => {
						e.preventDefault();
						// handleSubmit(e);
						setSubmit(true);
					}}
				>
					<FieldSet>
						<FieldLegend>{trans("title")}</FieldLegend>
						<FieldDescription
							className={lang === Languages[0] ? "text-right" : "text-left"}
						>
							{trans("description")}
						</FieldDescription>

						<FieldGroup>
							<Field>
								<FieldLabel htmlFor="note-title">
									{trans("titleInput.title")}
								</FieldLabel>
								<Input
									className="caret-blue-400"
									id="note-title"
									autoComplete="off"
									placeholder={trans("titleInput.placeholder")}
									value={title}
									onChange={(e) => setTitle(e.target.value)}
									aria-invalid={!!titleError}
								/>
								{titleError && (
									<FieldError>{trans("titleInput.required")}</FieldError>
								)}
							</Field>

							<Field>
								<FieldLabel htmlFor="note-category">
									{trans("categoryInput.title")}
								</FieldLabel>
								{isAddCategoryOpen ? (
									<AddCategoryInputField />
								) : (
									<CategorySelectField />
								)}
							</Field>
						</FieldGroup>

						<div className="mt-4 flex justify-end">
							<Button type="submit">{trans("submitButton")}</Button>
						</div>
					</FieldSet>
				</form>
			</DialogContent>
		</Dialog>
	);
}

function CategorySelectField() {
	const { setIsAddCategoryOpen: onClick } = useAddNoteDialogStore();
	return (
		<div className="flex gap-4 justify-around items-center">
			<CategorySelect />
			<Button
				variant="secondary"
				className="cursor-pointer"
				onClick={() => {
					onClick(true);
				}}
			>
				<PlusIcon />
			</Button>
		</div>
	);
}

function AddCategoryInputField() {
	const { t } = useTranslation();
	const { error, handleClick, close, handleInputChange, category } =
		useAddCategoryFieldData();
	return (
		<div className="flex  justify-around items-center gap-3">
			<Button
				className="cursor-pointer"
				onClick={close}
				variant={category.length > 0 ? "destructive" : "secondary"}
			>
				<ArrowLeft />
			</Button>
			<Input
				className={`${error ? "border-red-400" : ""} caret-blue-400`}
				value={category}
				placeholder="Work | Personal"
				onChange={handleInputChange}
			/>
			<Button className="cursor-pointer" onClick={handleClick}>
				{t("Header.addNoteDialog.categoryInput.button")}
			</Button>
		</div>
	);
}
