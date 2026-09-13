import { Check, Sparkles, Star, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";

export function AuthBrandPanel() {
	const { t } = useTranslation();

	const features = [
		t("Auth.brand.feature1"),
		t("Auth.brand.feature2"),
		t("Auth.brand.feature3"),
	];

	return (
		<aside className="relative hidden w-[45%] flex-col justify-between overflow-hidden bg-[var(--sidebar)] p-8 text-[var(--sidebar-foreground)] lg:flex">
			<div className="absolute inset-0 bg-[var(--sidebar-accent)] opacity-80" />

			<div className="relative z-10">
				<div className="mb-10 inline-flex items-center gap-3 rounded-full border border-[var(--sidebar-border)] bg-[var(--card)] px-3 py-2">
					<div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)]">
						<Sparkles size={16} />
					</div>
					<span className="text-sm font-semibold tracking-[0.2em] uppercase text-[var(--foreground)]">
						{t("Auth.brand.name")}
					</span>
				</div>

				<div className="mb-8 flex items-center gap-3 text-[var(--muted-foreground)]">
					<div className="rounded-full border border-[var(--border)] bg-[var(--accent)] p-2 text-[var(--accent-foreground)]">
						<Star size={16} fill="currentColor" />
					</div>
					<span className="text-sm font-medium text-[var(--foreground)]">
						{t("Auth.brand.tagline")}
					</span>
				</div>

				<div className="space-y-5">
					<p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--muted-foreground)]">
						{t("Auth.brand.welcomeBack")}
					</p>
					<h1 className="max-w-md text-4xl font-semibold leading-tight tracking-tight text-[var(--foreground)]">
						{t("Auth.brand.headline")}
					</h1>
					<p className="max-w-md text-base leading-7 text-[var(--muted-foreground)]">
						{t("Auth.brand.description")}
					</p>
				</div>
			</div>

			<div className="relative z-10 space-y-5">
				<div className="grid gap-3">
					{features.map((item) => (
						<div
							key={item}
							className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--foreground)]"
						>
							<span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-foreground)]">
								<Check size={14} />
							</span>
							{item}
						</div>
					))}
				</div>

				<div className="flex items-center justify-between rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-4">
					<div>
						<p className="text-xs uppercase tracking-[0.25em] text-[var(--muted-foreground)]">
							{t("Auth.brand.dailyFocus")}
						</p>
						<p className="mt-2 text-2xl font-semibold text-[var(--foreground)]">
							8.4k
						</p>
					</div>
					<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary)] text-[var(--primary-foreground)]">
						<Zap size={18} />
					</div>
				</div>
			</div>

			<div className="pointer-events-none absolute -bottom-16 right-8 z-0 h-40 w-40 rounded-full bg-[var(--primary)] opacity-15 blur-3xl" />
			<div className="pointer-events-none absolute left-12 top-28 z-0 h-32 w-32 rounded-full bg-[var(--accent)] opacity-20 blur-3xl" />

			<div className="absolute bottom-6 right-6 z-10 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)]">
				<span className="inline-flex h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
				{t("Auth.brand.liveSync")}
			</div>
		</aside>
	);
}
