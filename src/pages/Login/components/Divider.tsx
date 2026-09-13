import { useTranslation } from 'react-i18next';

export default function Divider() {
    const { t } = useTranslation();

    return (
        <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-[var(--border)]" />
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--muted-foreground)]">
                {t("Auth.or")}
            </span>
            <div className="h-px flex-1 bg-[var(--border)]" />
        </div>
    );
}