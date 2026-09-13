import { useTranslation } from "react-i18next";
import LangToggle from "../main/LangToggle";
import { AuthBrandPanel } from "./components/AuthBrandPanel";
import { AuthLayout } from "./components/AuthLayout";
import { LoginForm } from "./components/LoginForm";
import NavigationButtons from "./components/NavigationButton";

export default function LoginPage() {

	return (
		<AuthLayout>
			<AuthBrandPanel />

			<section className="relative flex w-full items-center justify-center bg-card p-5 sm:p-8 lg:w-[55%] lg:p-10">
				<div className="absolute right-4 top-4 z-20 md:right-6 md:top-6">
					<LangToggle useText={false} />
				</div>

				<div className="w-full max-w-md">
					<NavigationButtons />

					<WelcomeStatment />

					<LoginForm />
				</div>
			</section>
		</AuthLayout>
	);
}

function WelcomeStatment() {
	const { t } = useTranslation();
	return (
		<div className="mb-6">
			<p className="mb-2 text-sm font-medium uppercase tracking-[0.28em] text-[var(--primary)]">
				{t("Auth.welcome")}
			</p>
			<h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
				{t("Auth.title")}
			</h1>
		</div>
	);
}
