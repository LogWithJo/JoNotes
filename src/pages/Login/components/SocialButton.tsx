import type { ReactNode } from "react";

export function SocialButton({
	children,
	label,
}: {
	children: ReactNode;
	label: string;
}) {
	return (
		<button
			type="button"
			className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--ring)] hover:bg-[var(--secondary)]"
		>
			<span className="flex h-5 w-5 items-center justify-center">
				{children}
			</span>
			{label}
		</button>
	);
}
