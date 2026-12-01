import { createFileRoute, Link } from "@tanstack/react-router";

import { UNIT_ORDER, UNITS } from "../lib/units";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<main className="mx-auto w-full max-w-content px-6 py-10">
			<p className="eyebrow">Aspen OS Console</p>
			<h1 className="mt-2 text-display-sm font-semibold tracking-tight">Units</h1>
			<p className="mt-2 max-w-prose text-muted-foreground">
				Static preview of the nine platform units. Phase 2 wires each card to live server functions.
			</p>
			<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{UNIT_ORDER.map((name) => {
					const unit = UNITS[name];
					if (!unit) return null;
					return (
						<Link
							key={name}
							to="/units/$unitName"
							params={{ unitName: name }}
							className="rounded-card border bg-card p-5 shadow-sm transition-colors hover:bg-container"
						>
							<div className="flex items-center justify-between gap-2">
								<h2 className="text-lg font-semibold">{unit.title}</h2>
								<code className="rounded-pill bg-muted px-2 py-0.5 font-mono text-2xs text-muted-foreground">
									${unit.name}
								</code>
							</div>
							<p className="mt-2 text-sm text-muted-foreground">{unit.description}</p>
							<p className="mt-3 font-mono text-2xs text-muted-foreground">
								{unit.reads.length} reads · {unit.writes.length} writes
							</p>
						</Link>
					);
				})}
			</div>
		</main>
	);
}
