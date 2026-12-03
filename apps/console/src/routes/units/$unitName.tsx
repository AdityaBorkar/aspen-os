import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "../../components/page";
import { Badge } from "../../components/ui/badge";
import { Card, CardDescription, CardTitle } from "../../components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../../components/ui/table";
import { PREVIEWS, UNITS } from "../../lib/units";

export const Route = createFileRoute("/units/$unitName")({
	component: UnitDetail,
	head: ({ params }) => ({
		meta: [{ title: `${UNITS[params.unitName]?.title ?? "Unit"} · Aspen OS Console` }],
	}),
});

function UnitDetail() {
	const { unitName } = Route.useParams();
	const unit = UNITS[unitName];
	if (!unit) {
		return (
			<div className="flex flex-col gap-4">
				<PageHeader eyebrow="Not found" title={`Unknown unit “${unitName}”`} />
				<Link to="/" className="text-sm text-brand underline underline-offset-4">
					← Back to units
				</Link>
			</div>
		);
	}
	const preview = PREVIEWS[unitName];

	return (
		<div className="flex flex-col gap-4">
			<PageHeader
				eyebrow="Platform unit"
				title={unit.title}
				description={unit.description}
				actions={
					<Badge variant="secondary" className="font-mono">
						${unit.name}
					</Badge>
				}
			/>

			<div className="grid gap-4 md:grid-cols-2">
				<Card>
					<CardTitle>Reads</CardTitle>
					<ul className="flex flex-col gap-1.5">
						{unit.reads.map((op) => (
							<li key={op}>
								<code className="rounded border border-border bg-surface-inset px-2 py-1 font-mono text-2xs text-foreground-secondary">
									{op}
								</code>
							</li>
						))}
					</ul>
				</Card>
				<Card>
					<CardTitle>Writes</CardTitle>
					{unit.writes.length === 0 ? (
						<CardDescription>Read-only unit.</CardDescription>
					) : (
						<ul className="flex flex-col gap-1.5">
							{unit.writes.map((op) => (
								<li key={op}>
									<code className="rounded border border-border bg-surface-inset px-2 py-1 font-mono text-2xs text-foreground-secondary">
										{op}
									</code>
								</li>
							))}
						</ul>
					)}
				</Card>
			</div>

			{preview && (
				<Card>
					<CardTitle>Sample preview</CardTitle>
					<CardDescription>
						Static rows. Live source:{" "}
						<code className="font-mono text-2xs text-foreground">{preview.live}</code>
					</CardDescription>
					<Table aria-label="Unit sample preview">
						<TableHeader>
							<TableRow>
								{preview.columns.map((col) => (
									<TableHead key={col}>{col}</TableHead>
								))}
							</TableRow>
						</TableHeader>
						<TableBody>
							{preview.rows.map((row, i) => (
								<TableRow key={i}>
									{row.map((cell, j) => (
										<TableCell key={j} className="font-mono text-xs text-foreground-secondary">
											{preview.columns[j]?.toLowerCase() === "level" ? (
												<Badge
													variant={
														cell === "error"
															? "destructive"
															: cell === "warn"
																? "warning"
																: cell === "info"
																	? "info"
																	: "secondary"
													}
												>
													{cell}
												</Badge>
											) : (
												cell
											)}
										</TableCell>
									))}
								</TableRow>
							))}
						</TableBody>
					</Table>
				</Card>
			)}

			<div className="rounded-xl border border-border bg-card px-4 py-3">
				<p className="text-sm text-muted-foreground">
					Live source:{" "}
					<code className="font-mono text-2xs text-foreground">
						{preview?.live ?? unit.reads[0] ?? unit.name}
					</code>{" "}
					via server function.
				</p>
			</div>
			{/* shortcut: preview rows are static, replace with createServerFn + getConsolePlatform() when this unit goes live */}
		</div>
	);
}
