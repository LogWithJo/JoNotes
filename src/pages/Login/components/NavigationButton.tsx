import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { State, setState } from "@/stores/notePage.slice";
import type { RootState } from "@/stores/store";

function NavigationButtons() {
	return (
		<div className="mb-6 inline-flex w-full rounded-full border border-border bg-secondary p-1.5">
			{Object.values(State).map((newState) => {
				return <NavButton key={newState} newState={newState} />;
			})}
		</div>
	);
}

export default NavigationButtons;

function NavButton({ newState }: { newState: State }) {
	const { t } = useTranslation();
	const { state } = useSelector((state: RootState) => state.notes);
	const dispatch = useDispatch();
	return (
		<button
			type="button"
			disabled={state === State[newState]}
			onClick={() => {
				dispatch(setState(State[newState]));
			}}
			className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition (${state === State[newState] ? "hover:text-[var(--foreground)] bg-card shadow-sm" : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"})]`}
		>
			{t(`Auth.${newState}Tab`)}
		</button>
	);
}
