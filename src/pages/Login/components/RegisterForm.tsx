import { Briefcase, Lock, Mail, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AuthInput } from "./AuthInput";
import { SocialButton } from "./SocialButton";

export function RegisterForm() {
	return (
		<div className="space-y-5">
			<div className="grid gap-3 sm:grid-cols-2">
				<SocialButton label="Google">
					<svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
						<path
							d="M21.8 12.23c0-.72-.07-1.41-.2-2.08H12v3.94h5.39a4.6 4.6 0 0 1-2 3.02v2.5h3.22c1.9-1.75 2.99-4.33 2.99-7.38Z"
							fill="#4285F4"
						/>
						<path
							d="M12 22c2.7 0 4.96-.9 6.61-2.43l-3.22-2.5c-.9.6-2.06.96-3.39.96-2.61 0-4.82-1.76-5.61-4.13H.79v2.62A10 10 0 0 0 12 22Z"
							fill="#34A853"
						/>
						<path
							d="M6.39 19.81A6 6 0 0 1 6 17.3V14.7H2.78A10 10 0 0 0 2 12c0-1.63.39-3.18 1.08-4.56L6.39 10.1A6 6 0 0 1 6 12c0 1.36.45 2.6 1.21 3.58l-.82 4.23Z"
							fill="#FBBC05"
						/>
						<path
							d="M12 3.98c1.47 0 2.79.5 3.83 1.49l2.86-2.86A9.94 9.94 0 0 0 12 2a10 10 0 0 0-9.21 5.44L6.39 9.9c.79-2.37 2.99-4.12 5.61-4.12Z"
							fill="#EA4335"
						/>
					</svg>
				</SocialButton>
				<SocialButton label="GitHub">
					<svg
						viewBox="0 0 24 24"
						fill="currentColor"
						className="h-4 w-4"
						aria-hidden="true"
					>
						<path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.72.5.09.68-.22.68-.49v-1.72c-2.78.61-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.52 1.04 1.52 1.04.9 1.54 2.35 1.1 2.92.84.09-.66.35-1.1.63-1.35-2.22-.25-4.55-1.12-4.55-4.96 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.28.1-2.66 0 0 .83-.27 2.75 1.02A9.28 9.28 0 0 1 12 7.55c.84 0 1.69.11 2.48.33 1.92-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.41.1 2.66.64.7 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.95.36.3.68.9.68 1.82v2.7c0 .27.18.59.69.49A10.28 10.28 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
					</svg>
				</SocialButton>
			</div>

			<div className="flex items-center gap-3">
				<div className="h-px flex-1 bg-[var(--border)]" />
				<span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--muted-foreground)]">
					or
				</span>
				<div className="h-px flex-1 bg-[var(--border)]" />
			</div>

			<div className="space-y-4">
				<AuthInput
					label="Full name"
					placeholder="Alex Morgan"
					icon={<User size={16} />}
				/>
				<AuthInput
					label="Work email"
					type="email"
					placeholder="alex@company.com"
					icon={<Mail size={16} />}
				/>
				<AuthInput
					label="Password"
					type="password"
					placeholder="Create a strong password"
					icon={<Lock size={16} />}
				/>
			</div>

			<div className="rounded-2xl border border-[var(--border)] bg-[var(--accent)] p-3 text-sm text-[var(--accent-foreground)]">
				<div className="flex items-center gap-2 font-medium">
					<Briefcase size={16} />
					Includes team workspace and AI summaries
				</div>
			</div>

			<Button className="h-12 w-full rounded-2xl bg-[var(--primary)] text-sm font-semibold text-[var(--primary-foreground)] hover:bg-[var(--primary)]">
				Create account
			</Button>

			<div className="flex items-center justify-center gap-2 text-sm text-[var(--muted-foreground)]">
				<span>Already have an account?</span>
				<button
					type="button"
					className="font-semibold text-[var(--primary)] transition hover:text-[var(--foreground)]"
				>
					Sign in
				</button>
			</div>
		</div>
	);
}
