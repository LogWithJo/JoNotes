import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export const State = {
	login: "login",
	register: "register",
} as const;
export type State = (typeof State)[keyof typeof State];

type TLoginStore = {
	state: State;
	email: string;
	password: string;
	errorMsg: string;
	showError: boolean;
	setState: (newState: State) => void;
	setEmail: (newEmail: string) => void;
	setPassword: (newPassword: string) => void;
	setError: (newErrorMsg: string) => void;
};

export const useLoginStore = create<TLoginStore>()(
	devtools(
		persist(
			(set) => ({
				state: State.login,
				email: "",
				password: "",
				errorMsg: "",
				showError: false,
				setState: (newState) => set({ state: newState }),
				setEmail: (newEmail) => set({ email: newEmail }),
				setPassword: (newPassword) => set({ password: newPassword }),
				setError: (newErrorMsg) => {
					set({ errorMsg: newErrorMsg, showError: true });
					setTimeout(() => {
						set({ errorMsg: "", showError: false });
					}, 3000);
				},
			}),
			{ name: "login-data-storage" },
		),
	),
);
