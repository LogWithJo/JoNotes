/** biome-ignore-all assist/source/organizeImports: <explanation> */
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
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { useLang } from "@/hooks/hooks";
import { Commands, Languages } from "@/lib/constants";
import type { NoteType } from "@/lib/type";
import { getCommands, getHotKey } from "@/lib/utils";
import { useCreateNoteuseQuery } from "@/queries/queries";
import { useAddNoteDialogStore } from "@/stores/addNoteDialog.store";
import { ArrowLeft, Loader2, PlusIcon } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useHotkeys } from "react-hotkeys-hook";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export function InlineLoadingOverlay({ isPending }: { isPending: boolean }) {
	if (!isPending) return null;

	return (
		<div className="fixed inset-0 z-[70] flex items-center justify-center bg-background/70 backdrop-blur-[2px]">
			<Loader2 className="size-10 animate-spin text-primary sm:size-12" />
		</div>
	);
}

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
	function trans(direction: string) {
		const text = t(`Header.addNoteDialog.${direction}`);
		return text;
	}
	const [title, setTitle] = useState<NoteType["title"]>("");
	const [isDialogOpen, setIsDialogOpen] = useState(false);
	const { mutate, isError, isPending } = useCreateNoteuseQuery();
	const { category, isAddCategoryOpen } = useAddNoteDialogStore();
	const navigate = useNavigate();
	const { lang } = useLang();

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (!title || !category) {
			throw new Error("Error");
		}
		mutate(
			{ title, category },
			{
				onSuccess: (responseData) => {
					navigate(`/note/${responseData.id}`);
				},
			},
		);
	}

	useHotkeys(getHotKey(Commands.NEWNOTE_COMMAND), (e) => {
		e.preventDefault();
		setIsDialogOpen(true);
	});

	return (
		<Dialog
			open={isDialogOpen}
			onOpenChange={(e) => {
				setIsDialogOpen(e);
			}}
		>
			<InlineLoadingOverlay isPending={isPending} />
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
				<form onSubmit={handleSubmit}>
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
									aria-invalid={isError}
								/>
								{isError && (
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
	const { setIsAddCategoryOpen } = useAddNoteDialogStore();
	return (
		<div className="flex gap-4 justify-around items-center">
			<CategorySelect />
			<Button
				variant="secondary"
				className="cursor-pointer"
				onClick={() => {
					setIsAddCategoryOpen(true);
				}}
			>
				<PlusIcon />
			</Button>
		</div>
	);
}

function AddCategoryInputField() {
	const { category, setCategory, setIsAddCategoryOpen, addCategory } =
		useAddNoteDialogStore();
	const { t } = useTranslation();
	const [error, setError] = useState(false);
	function close() {
		setIsAddCategoryOpen(false);
		setCategory("");
	}
	function handleClick() {
		if (category.length === 0) {
			setError(true);
			return false;
		}
		addCategory(category.toLocaleLowerCase());
		setIsAddCategoryOpen(false);
	}
	function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
		setError(false);
		setCategory(e.target.value);
	}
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

export function CategorySelect() {
	const { categoriesList, setCategory, isAddCategoryOpen, category } =
		useAddNoteDialogStore();
	const categoryItems: { label: ReactNode; value: string }[] =
		categoriesList.map((category) => ({
			label: <div>{category}</div>,
			value: category,
		}));
	const lastCategory = categoriesList.at(-1);
	useEffect(() => {
		if (!category && lastCategory) {
			setCategory(lastCategory);
		}
	}, [category, lastCategory, setCategory]);
	return (
		<Select
			value={category}
			onValueChange={(value) => {
				if (typeof value !== "string") return;
				setCategory(
					isAddCategoryOpen ? categoriesList[categoriesList.length - 1] : value,
				);
			}}
		>
			<SelectTrigger className="w-full">
				<SelectValue />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>
						{categoryItems.length > 0 ? "Categories" : "No Categories Found"}
					</SelectLabel>
					{categoryItems.map((item) => (
						<SelectItem key={item.value} value={item.value}>
							{item.label}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}
