import { useEffect } from "react";

export function Dialog({
	children,
	onClose,
	open,
	title,
}: {
	children: React.ReactNode;
	onClose: () => void;
	open: boolean;
	title: string;
}) {
	useEffect(() => {
		if (!open) {
			return;
		}
		function onKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				onClose();
			}
		}
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		globalThis.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			globalThis.removeEventListener("keydown", onKeyDown);
		};
	}, [onClose, open]);

	if (!open) {
		return null;
	}

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-scrim p-4"
			onClick={onClose}
			role="presentation"
		>
			<section
				aria-label={title}
				aria-modal="true"
				className="w-full max-w-lg rounded-dialog border bg-popover p-6 shadow-floating"
				onClick={(event) => event.stopPropagation()}
				role="dialog"
			>
				<div className="flex items-center justify-between">
					<h2 className="font-semibold">{title}</h2>
					<button
						type="button"
						aria-label="Close dialog"
						className="rounded-control px-2 py-1 text-sm text-muted-foreground hover:bg-container"
						onClick={onClose}
					>
						✕
					</button>
				</div>
				<div className="mt-4">{children}</div>
			</section>
		</div>
	);
}
