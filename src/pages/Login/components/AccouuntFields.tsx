import { Lock, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLoginStore } from "@/stores/Login.store";
import { AuthInput } from "./AuthInput";

export default function AccountFields() {
	const { setEmail, setPassword, email, password } = useLoginStore();
	const { t } = useTranslation();

	return (
		<div className="space-y-4">
			<AuthInput
				label={t("Auth.emailLabel")}
				type="email"
				oldValue={email}
				onChange={(input: string) => setEmail(input)}
				placeholder={t("Auth.emailPlaceholder")}
				icon={<Mail size={16} />}
			/>
			<AuthInput
				label={t("Auth.passwordLabel")}
				oldValue={password}
				onChange={(input: string) => setPassword(input)}
				type="password"
				placeholder={t("Auth.passwordPlaceholder")}
				icon={<Lock size={16} />}
			/>
		</div>
	);
}
