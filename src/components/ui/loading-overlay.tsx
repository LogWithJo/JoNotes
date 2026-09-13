export default function LoadingOverlay() {
    console.log("found")
	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
			<div className="flex flex-col items-center">
				{/** biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
				<svg
					className="h-12 w-12 animate-spin text-white"
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
				>
					<circle
						className="opacity-25"
						cx="12"
						cy="12"
						r="10"
						stroke="currentColor"
						strokeWidth="4"
					></circle>
					<path
						className="opacity-75"
						fill="currentColor"
						d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
					></path>
				</svg>
				<span className="mt-2 text-sm text-white">Loading...</span>
			</div>
		</div>
	);
}
