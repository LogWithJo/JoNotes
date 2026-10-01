import { Lock, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { setEmail, setPassword } from "@/stores/notePage.slice";
import type { RootState } from "@/stores/store";
import { AuthInput } from "./AuthInput";

export default function AccountFields() {
	const { email, password } = useSelector((state: RootState) => state.notes);
	const dispatch = useDispatch();
	const { t } = useTranslation();

	return (
		<div className="space-y-4">
			<AuthInput
				label={t("Auth.emailLabel")}
				type="email"
				oldValue={email}
				onChange={(input: string) => dispatch(setEmail(input))}
				placeholder={t("Auth.emailPlaceholder")}
				icon={<Mail size={16} />}
			/>
			<AuthInput
				label={t("Auth.passwordLabel")}
				oldValue={password}
				onChange={(input: string) => dispatch(setPassword(input))}
				type="password"
				placeholder={t("Auth.passwordPlaceholder")}
				icon={<Lock size={16} />}
			/>
		</div>
	);
}
