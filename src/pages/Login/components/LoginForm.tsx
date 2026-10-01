import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import LoadingOverlay from "@/components/ui/loading-overlay";
import { setError, setState } from "@/stores/notePage.slice";
import type { RootState } from "@/stores/store";
import AccountFields from "./AccouuntFields";
import Divider from "./Divider";
import ErorrMsg from "./ErrorMsg";
import ForgetPassword from "./ForgetPassword";
import GithubLogin from "./GithubLogin";
import GoogleLogin from "./GoogleLogin";
import RememberMe from "./RememberMe";

export function LoginForm() {
	return (
		<div className="space-y-5">
			<div className="grid gap-3 sm:grid-cols-2">
				<GoogleLogin />
				<GithubLogin />
			</div>

			<Divider />

			<ErorrMsg />
			<AccountFields />

			<div className="flex items-center justify-between text-sm">
				<RememberMe />
				<ForgetPassword />
			</div>

			<SignInButton />
		</div>
	);
}

function SignInButton() {
	const { email, password, state } = useSelector(
		(state: RootState) => state.notes,
	);
	const dispatch = useDispatch();
	const { setToken } = useAuthStore();
	const [clicked, setClicked] = useState(false);
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();
	const { t } = useTranslation();

	async function fetchUser(email: string, password: string, fetchType: State) {
		const request = await fetch(
			`https://jonotes-production.up.railway.app/auth/${fetchType}`,
			{
				method: "POST",

				headers: {
					"Content-Type": "application/json",
				},

				body: JSON.stringify({
					email,
					password,
				}),
			},
		);

		const res: { token: number | string; user: { id: number; email: string } } =
			await request.json();

		console.log(request);
		console.log(res);

		if (
			fetchType === State.register &&
			(request.status === 409 || request.ok)
		) {
			dispatch(setState(State.login));
			return;
		}

		if (!request.ok) {
			setError("error");
			return;
		}

		if (fetchType === State.login && request.ok) {
			setToken(String(res.token));
			navigate("/");
			setLoading(false);
			return;
		}
	}

	// biome-ignore lint/correctness/useExhaustiveDependencies: <I don't need to any fetching requests for changing email or password only for clicking>
	useEffect(() => {
		if (!clicked) return;

		const run = async () => {
			if (state === State.register) {
				fetchUser(email, password, State.register);
			} else if (state === State.login) {
				fetchUser(email, password, State.login);
			}
			setClicked(false);
		};

		run();
	}, [clicked]);

	return (
		<>
			{loading && <LoadingOverlay />}
			<Button
				disabled={clicked}
				onClick={() => {
					setClicked(true);
					setLoading(true);
				}}
				className="h-12 w-full rounded-2xl bg-[var(--primary)] text-sm font-semibold text-[var(--primary-foreground)] hover:bg-[var(--primary)]"
			>
				{t("Auth.signIn")}
			</Button>
		</>
	);
}
