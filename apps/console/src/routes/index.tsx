import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div>
			<p className="eyebrow">Aspen OS Console</p>
			<h1 className="mt-2 text-display-sm font-semibold tracking-tight">Units</h1>
			<p className="mt-2 max-w-prose text-muted-foreground">
				Static preview of the seven platform units. Select a unit from the sidebar to inspect its
				reads, writes, and sample preview. Phase 2 wires each unit to live server functions.
			</p>
		</div>
	);
}
