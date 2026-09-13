import { useTranslation } from 'react-i18next';

export default function RememberMe() {
    const { t } = useTranslation();

    return (
        <label className="inline-flex items-center gap-2 text-[var(--muted-foreground)]">
            <input
                type="checkbox"
                className="h-4 w-4 rounded border-[var(--border)] text-[var(--primary)] focus:ring-[var(--ring)]"
            />
            {t("Auth.rememberMe")}
        </label>
    );
}