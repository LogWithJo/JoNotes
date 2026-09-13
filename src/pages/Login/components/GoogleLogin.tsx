import { useTranslation } from 'react-i18next';
import { SocialButton } from './SocialButton';

export default function GoogleLogin() {
    const { t } = useTranslation();

    return (
        <SocialButton label={t("Auth.google")}>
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
    );
}
