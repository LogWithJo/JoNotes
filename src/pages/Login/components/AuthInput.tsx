import type { ReactNode } from "react";

export function AuthInput({
	label,
	type = "text",
	placeholder,
	icon,
	onChange,
	oldValue,
}: {
	label: string;
	type?: string;
	placeholder: string;
	icon?: ReactNode;
	onChange?: (input: string) => void;
	oldValue?: string;
}) {
	return (
		<label className="block space-y-2">
			<span className="text-sm font-medium text-[var(--foreground)]">
				{label}
			</span>
			<div className="relative">
				{icon ? (
					<span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[var(--muted-foreground)]">
						{icon}
					</span>
				) : null}
				<input
					onChange={(event) => onChange?.(event.target.value)}
					value={oldValue ?? ""}
					type={type}
					placeholder={placeholder}
					className={`h-12 w-full rounded-2xl border border-[var(--border)] bg-[var(--input)] px-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition focus:border-[var(--ring)] focus:bg-[var(--card)] focus:outline-none focus:ring-4 focus:ring-[var(--ring)] ${
						icon ? "pl-11" : ""
					}`}
				/>
			</div>
		</label>
	);
}
