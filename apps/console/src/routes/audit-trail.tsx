import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Fragment, useState } from "react";

import type { AuditLogRow } from "../lib/console";

interface AuditFilters {
	action: string;
	actorId: string;
	crudAction: string;
	entityId: string;
	entityType: string;
}

const EMPTY_FILTERS: AuditFilters = {
	action: "",
	actorId: "",
	crudAction: "",
	entityId: "",
	entityType: "",
};

const fetchAuditLogs = createServerFn({ method: "GET" })
	.validator((data: unknown) => data as AuditFilters)
	.handler(async ({ data }) => {
		const { listAuditLogs } = await import("../lib/console");
		return listAuditLogs({
			...(data.action.trim() ? { action: data.action.trim() } : {}),
			...(data.actorId.trim() ? { actorId: data.actorId.trim() } : {}),
			...(data.crudAction ? { crudAction: data.crudAction } : {}),
			...(data.entityId.trim() ? { entityId: data.entityId.trim() } : {}),
			...(data.entityType.trim() ? { entityType: data.entityType.trim() } : {}),
			limit: 200,
		});
	});

export const Route = createFileRoute("/audit-trail")({
	component: AuditTrailPage,
	loader: () => fetchAuditLogs({ data: EMPTY_FILTERS }),
});

const INPUT_CLASS = "rounded-control border px-3 py-2 text-sm";

function AuditTrailPage() {
	const initial = Route.useLoaderData();
	const [filters, setFilters] = useState<AuditFilters>(EMPTY_FILTERS);
	const [applied, setApplied] = useState<AuditFilters>(EMPTY_FILTERS);
	const [rows, setRows] = useState<AuditLogRow[]>(initial);
	const [expandedId, setExpandedId] = useState<string | null>(null);
	const [generatedAt, setGeneratedAt] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	function set(key: keyof AuditFilters, value: string) {
		setFilters((prev) => ({ ...prev, [key]: value }));
	}

	async function runQuery(next: AuditFilters) {
		setLoading(true);
		setError(null);
		try {
			setRows(await fetchAuditLogs({ data: next }));
			setApplied(next);
			setExpandedId(null);
			setGeneratedAt(new Date().toISOString());
		} catch (error_) {
			setError(error_ instanceof Error ? error_.message : "Query failed");
		} finally {
			setLoading(false);
		}
	}

	async function onSearch(event?: React.FormEvent) {
		event?.preventDefault();
		await runQuery(filters);
	}

	async function onReset() {
		setFilters(EMPTY_FILTERS);
		await runQuery(EMPTY_FILTERS);
	}

	const activeFilterSummary = Object.values(applied).some((v) => v)
		? Object.entries(applied)
				.filter(([, v]) => v)
				.map(([k, v]) => `${k}=${v}`)
				.join(", ")
		: "none";

	return (
		<div>
			<style>{`@media print {
				aside { display: none !important; }
				main { overflow: visible !important; padding: 0 !important; }
				tr { break-inside: avoid; }
			}`}</style>
			<div className="flex items-center justify-between print:hidden">
				<h1 className="text-display-sm font-semibold tracking-tight">Audit Trail</h1>
				<button
					type="button"
					className="rounded-control border px-3 py-2 text-sm font-semibold"
					onClick={() => globalThis.print()}
				>
					Print
				</button>
			</div>
			<h1 className="hidden text-display-sm font-semibold tracking-tight print:block">
				Audit Trail
			</h1>
			<p className="mt-2 hidden text-sm text-muted-foreground print:block">
				Generated {generatedAt ?? "initial load"} · {rows.length} records · Filters:{" "}
				{activeFilterSummary}
			</p>
			{error && (
				<p className="mt-4 rounded-control border border-danger px-3 py-2 text-sm text-danger print:hidden">
					{error}
				</p>
			)}
			<form
				onSubmit={onSearch}
				className="mt-4 grid gap-2 rounded-card border bg-card p-5 sm:grid-cols-2 lg:grid-cols-3 print:hidden"
			>
				<input
					className={INPUT_CLASS}
					placeholder="Action (e.g. tenant.onboarded)"
					aria-label="Action"
					value={filters.action}
					onChange={(event) => set("action", event.target.value)}
				/>
				<input
					className={INPUT_CLASS}
					placeholder="Entity type"
					aria-label="Entity type"
					value={filters.entityType}
					onChange={(event) => set("entityType", event.target.value)}
				/>
				<input
					className={INPUT_CLASS}
					placeholder="Entity ID"
					aria-label="Entity ID"
					value={filters.entityId}
					onChange={(event) => set("entityId", event.target.value)}
				/>
				<input
					className={INPUT_CLASS}
					placeholder="Actor ID"
					aria-label="Actor ID"
					value={filters.actorId}
					onChange={(event) => set("actorId", event.target.value)}
				/>
				<select
					className={INPUT_CLASS}
					aria-label="CRUD action"
					value={filters.crudAction}
					onChange={(event) => set("crudAction", event.target.value)}
				>
					<option value="">All CRUD actions</option>
					<option value="create">create</option>
					<option value="update">update</option>
					<option value="delete">delete</option>
				</select>
				<div className="flex gap-2 sm:col-span-2 lg:col-span-1">
					<button
						type="submit"
						disabled={loading}
						className="rounded-control bg-brand px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
					>
						{loading ? "Searching…" : "Search"}
					</button>
					<button
						type="button"
						onClick={onReset}
						disabled={loading}
						className="rounded-control border px-3 py-2 text-sm disabled:opacity-50"
					>
						Reset
					</button>
				</div>
			</form>
			<section className="mt-4 rounded-card border bg-card p-5 print:border-0 print:p-0">
				<h2 className="font-semibold print:hidden">Records ({rows.length})</h2>
				{rows.length === 0 ? (
					<p className="mt-4 text-sm text-muted-foreground">No records found.</p>
				) : (
					<div className="mt-3 overflow-x-auto print:overflow-visible">
						<table className="w-full text-left text-sm">
							<thead>
								<tr className="text-2xs tracking-wider text-muted-foreground uppercase">
									<th className="pr-4 pb-2 font-semibold">Time</th>
									<th className="pr-4 pb-2 font-semibold">Action</th>
									<th className="pr-4 pb-2 font-semibold">Entity</th>
									<th className="pr-4 pb-2 font-semibold">Actor</th>
									<th className="pr-4 pb-2 font-semibold">CRUD</th>
									<th className="pb-2 font-semibold print:hidden">Detail</th>
								</tr>
							</thead>
							<tbody>
								{rows.map((row) => (
									<Fragment key={row.id}>
										<tr key={row.id} className="border-t align-top">
											<td className="py-2 pr-4 font-mono text-2xs whitespace-nowrap">
												{row.performed_at.slice(0, 19).replace("T", " ")}
											</td>
											<td className="py-2 pr-4 font-mono text-2xs">{row.action}</td>
											<td className="py-2 pr-4 font-mono text-2xs">
												{row.entity_type}
												<br />
												<span className="text-muted-foreground">{row.entity_id}</span>
											</td>
											<td className="py-2 pr-4 font-mono text-2xs">{row.actor_id}</td>
											<td className="py-2 pr-4 font-mono text-2xs">{row.crud_action ?? "—"}</td>
											<td className="py-2 print:hidden">
												<button
													type="button"
													className="text-sm text-brand underline"
													onClick={() => setExpandedId(expandedId === row.id ? null : row.id)}
												>
													{expandedId === row.id ? "Hide" : "View"}
												</button>
											</td>
										</tr>
										{expandedId === row.id && (
											<tr key={`${row.id}-detail`}>
												<td colSpan={6} className="pb-3">
													<pre className="overflow-x-auto rounded-control bg-container p-3 font-mono text-2xs">
														{JSON.stringify(
															{
																changes: row.changes,
																idempotency_key: row.idempotency_key,
																metadata: row.metadata,
																new_state: row.new_state,
																previous_state: row.previous_state,
																request_id: row.request_id,
																seq: row.seq,
																trace_id: row.trace_id,
																workflow_run_id: row.workflow_run_id,
															},
															null,
															2,
														)}
													</pre>
												</td>
											</tr>
										)}
									</Fragment>
								))}
							</tbody>
						</table>
					</div>
				)}
			</section>
		</div>
	);
}
