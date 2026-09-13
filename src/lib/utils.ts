import { type ClassValue, clsx } from "clsx";
import type { TFunction } from "i18next";
import { twMerge } from "tailwind-merge";
import { COMMAND, CTRL, META } from "./constants";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function getHotKey(letter: string) {
	return `${CTRL}+${letter.trim()}, ${META}+${letter.trim}`;
}

export function getCommands(letter: string) {
	return `${COMMAND}${letter}`;
}

export function validateForm(
	email: string,
	password: string,
	t: TFunction<"translation", undefined>,
) {
	// Email validation
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	if (!email || email.trim() === "") {
		return t("validation.email.required");
	}

	if (!emailRegex.test(email)) {
		return t("validation.email.invalid");
	}

	// Password validation
	if (!password || password.trim() === "") {
		return t("validation.password.required");
	}

	if (password.length < 8) {
		return t("validation.password.tooShort");
	}

	if (!/[A-Z]/.test(password)) {
		return t("validation.password.noUppercase");
	}

	if (!/[a-z]/.test(password)) {
		return t("validation.password.noLowercase");
	}

	if (!/[0-9]/.test(password)) {
		return t("validation.password.noNumber");
	}

	// No errors
	return null;
}
