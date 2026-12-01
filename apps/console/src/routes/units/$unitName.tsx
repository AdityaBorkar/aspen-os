import { createFileRoute, Link } from "@tanstack/react-router";

import { PREVIEWS, UNITS } from "../../lib/units";

export const Route = createFileRoute("/units/$unitName")({ component: UnitDetail });

function UnitDetail() {
	const { unitName } = Route.useParams();
	const unit = UNITS[unitName];
	if (!unit) {
		return (
			<main className="mx-auto w-full max-w-content px-6 py-10">
				<p className="eyebrow">Not found</p>
				<h1 className="mt-2 text-display-sm font-semibold tracking-tight">
					Unknown unit “{unitName}”
				</h1>
				<Link to="/" className="mt-4 inline-block text-sm text-brand underline">
					← Back to units
				</Link>
			</main>
		);
	}
	const preview = PREVIEWS[unitName];

	return (
		<main className="mx-auto w-full max-w-content px-6 py-10">
			<Link to="/" className="text-sm text-brand underline">
				← All units
			</Link>
			<div className="mt-2 flex items-center gap-3">
				<h1 className="text-display-sm font-semibold tracking-tight">{unit.title}</h1>
				<code className="rounded-pill bg-muted px-2 py-0.5 font-mono text-2xs text-muted-foreground">
					${unit.name}
				</code>
			</div>
			<p className="mt-2 max-w-prose text-muted-foreground">{unit.description}</p>

			<div className="mt-8 grid gap-4 md:grid-cols-2">
				<section className="rounded-card border bg-card p-5 shadow-sm">
					<h2 className="font-semibold">Reads</h2>
					<ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
						{unit.reads.map((op) => (
							<li key={op}>
								<code className="font-mono text-2xs">{op}</code>
							</li>
						))}
					</ul>
				</section>
				<section className="rounded-card border bg-card p-5 shadow-sm">
					<h2 className="font-semibold">Writes</h2>
					<ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
						{unit.writes.map((op) => (
							<li key={op}>
								<code className="font-mono text-2xs">{op}</code>
							</li>
						))}
					</ul>
				</section>
			</div>

			{preview && (
				<section className="mt-4 rounded-card border bg-card p-5 shadow-sm">
					<h2 className="font-semibold">Sample preview (static)</h2>
					<table className="mt-3 w-full text-left text-sm">
						<thead>
							<tr className="text-2xs tracking-wider text-muted-foreground uppercase">
								{preview.columns.map((col) => (
									<th key={col} className="pr-4 pb-2 font-semibold">
										{col}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{preview.rows.map((row, i) => (
								<tr key={i} className="border-t">
									{row.map((cell, j) => (
										<td key={j} className="py-2 pr-4 font-mono text-2xs text-foreground-secondary">
											{cell}
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</section>
			)}

			<p className="mt-4 text-sm text-muted-foreground">
				Next phase: live{" "}
				<code className="font-mono text-2xs">{preview?.live ?? unit.reads[0] ?? unit.name}</code>{" "}
				via server function.
			</p>
			{/* shortcut: static mock, upgrade to createServerFn + TenantPlatform.run when server singleton lands */}
		</main>
	);
}
