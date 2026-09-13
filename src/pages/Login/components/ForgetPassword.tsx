import { useTranslation } from "react-i18next";

export default function ForgetPassword() {
	const { t } = useTranslation();

	return (
		<button
			type="button"
			className="font-medium text-[var(--primary)] transition hover:text-[var(--foreground)]"
		>
			{t("Auth.forgotPassword")}
		</button>
	);
}
