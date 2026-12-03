import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { PrinterIcon, SearchIcon } from "lucide-react";
import { Fragment, useState } from "react";

import { EmptyState, PageHeader } from "../components/page";
import { Alert } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../components/ui/select";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../components/ui/table";
import type { AuditLogRow } from "../lib/console";
import { formatTimestamp, plural } from "../lib/format";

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
	head: () => ({ meta: [{ title: "Audit Trail · Aspen OS Console" }] }),
	loader: () => fetchAuditLogs({ data: EMPTY_FILTERS }),
});

function AuditTrailPage() {
	const initial = Route.useLoaderData();
	const [filters, setFilters] = useState<AuditFilters>(EMPTY_FILTERS);
	const [applied, setApplied] = useState<AuditFilters>(EMPTY_FILTERS);
	const [rows, setRows] = useState<AuditLogRow[]>(initial);
	const [expandedId, setExpandedId] = useState<string | null>(null);
	const [generatedAt, setGeneratedAt] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	function setFilter(key: keyof AuditFilters, value: string) {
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

	const filterLabels: Record<keyof AuditFilters, string> = {
		action: "Action",
		actorId: "Actor",
		crudAction: "CRUD",
		entityId: "Entity ID",
		entityType: "Entity type",
	};
	const activeFilterSummary = Object.values(applied).some((v) => v)
		? Object.entries(applied)
				.filter(([, v]) => v)
				.map(([k, v]) => `${filterLabels[k as keyof AuditFilters]}: ${v}`)
				.join(" · ")
		: "none";

	return (
		<div className="flex flex-col gap-4">
			<PageHeader
				eyebrow="Admin"
				title="Audit Trail"
				description={`${generatedAt ? `Generated ${formatTimestamp(generatedAt)}` : "Initial load"} · Showing ${plural(rows.length, "audit event")} of up to 200 · Filters: ${activeFilterSummary}`}
				actions={
					<Button variant="outline" className="print:hidden" onClick={() => globalThis.print()}>
						<PrinterIcon /> Print
					</Button>
				}
			/>
			{error && (
				<Alert variant="destructive">
					<p className="text-sm">{error}</p>
				</Alert>
			)}
			<Card className="print:hidden">
				<form
					onSubmit={(e) => {
						e.preventDefault();
						void runQuery(filters);
					}}
					className="grid grid-cols-2 gap-3 lg:grid-cols-3"
				>
					<div className="grid gap-1.5">
						<Label htmlFor="audit-action">Action</Label>
						<Input
							id="audit-action"
							placeholder="tenant.onboarded"
							value={filters.action}
							onChange={(e) => setFilter("action", e.target.value)}
						/>
					</div>
					<div className="grid gap-1.5">
						<Label htmlFor="audit-entity-type">Entity type</Label>
						<Input
							id="audit-entity-type"
							value={filters.entityType}
							onChange={(e) => setFilter("entityType", e.target.value)}
						/>
					</div>
					<div className="grid gap-1.5">
						<Label htmlFor="audit-entity-id">Entity ID</Label>
						<Input
							id="audit-entity-id"
							value={filters.entityId}
							onChange={(e) => setFilter("entityId", e.target.value)}
						/>
					</div>
					<div className="grid gap-1.5">
						<Label htmlFor="audit-actor-id">Actor ID</Label>
						<Input
							id="audit-actor-id"
							value={filters.actorId}
							onChange={(e) => setFilter("actorId", e.target.value)}
						/>
					</div>
					<div className="col-span-2 grid gap-1.5 lg:col-span-1">
						<Label htmlFor="audit-crud">CRUD action</Label>
						<Select
							value={filters.crudAction || "all"}
							onValueChange={(value) =>
								setFilter("crudAction", value === null || value === "all" ? "" : value)
							}
						>
							<SelectTrigger id="audit-crud" aria-label="CRUD action" className="w-full capitalize">
								<SelectValue placeholder="All CRUD actions" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">All CRUD actions</SelectItem>
								<SelectItem value="create">create</SelectItem>
								<SelectItem value="update">update</SelectItem>
								<SelectItem value="delete">delete</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div className="col-span-2 flex items-end gap-2 lg:col-span-1">
						<Button type="submit" disabled={loading}>
							<SearchIcon /> {loading ? "Searching…" : "Search"}
						</Button>
						<Button
							type="button"
							variant="outline"
							disabled={loading}
							onClick={() => {
								setFilters(EMPTY_FILTERS);
								void runQuery(EMPTY_FILTERS);
							}}
						>
							Reset
						</Button>
					</div>
				</form>
			</Card>

			<Card className="gap-3 print:border-0 print:p-0 print:shadow-none">
				<div className="flex items-center justify-between print:hidden">
					<CardTitle>Audit events</CardTitle>
					<Badge variant="secondary">{rows.length}</Badge>
				</div>
				{rows.length === 0 ? (
					<EmptyState
						action={
							<Button
								variant="outline"
								onClick={() => {
									setFilters(EMPTY_FILTERS);
									void runQuery(EMPTY_FILTERS);
								}}
							>
								Clear filters
							</Button>
						}
						message="No audit events match these filters."
					/>
				) : (
					<Table aria-label="Audit events">
						<TableHeader>
							<TableRow>
								<TableHead>
									Time<span className="hidden sm:inline"> (UTC)</span>
								</TableHead>
								<TableHead>Action</TableHead>
								<TableHead className="max-sm:hidden">Entity</TableHead>
								<TableHead className="max-2xl:hidden">Actor</TableHead>
								<TableHead className="max-2xl:hidden">CRUD</TableHead>
								<TableHead className="text-right print:hidden">Detail</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{rows.map((row) => (
								<Fragment key={row.id}>
									<TableRow>
										<TableCell className="font-mono text-xs whitespace-nowrap">
											<span className="sm:hidden">{row.performed_at.slice(11, 19)}</span>
											<span className="hidden sm:inline">
												{row.performed_at.slice(0, 19).replace("T", " ")}
											</span>
										</TableCell>
										<TableCell className="font-mono text-xs max-sm:max-w-[170px] max-sm:truncate">
											{row.action}
										</TableCell>
										<TableCell className="font-mono text-xs max-sm:hidden">
											{row.entity_type}
											<span className="block text-muted-foreground">{row.entity_id}</span>
										</TableCell>
										<TableCell
											className="max-w-32 truncate font-mono text-xs max-2xl:hidden"
											title={row.actor_id}
										>
											{row.actor_id}
										</TableCell>
										<TableCell className="max-2xl:hidden">
											{row.crud_action ? (
												<Badge variant="outline">{row.crud_action}</Badge>
											) : (
												<span className="text-muted-foreground">—</span>
											)}
										</TableCell>
										<TableCell className="text-right print:hidden">
											<Button
												variant="ghost"
												size="sm"
												aria-expanded={expandedId === row.id}
												aria-label={`${expandedId === row.id ? "Hide" : "View"} details for ${row.action}`}
												onClick={() => setExpandedId(expandedId === row.id ? null : row.id)}
											>
												{expandedId === row.id ? "Hide" : "View"}
											</Button>
										</TableCell>
									</TableRow>
									{expandedId === row.id && (
										<TableRow id={`audit-detail-${row.id}`}>
											<TableCell colSpan={6} className="bg-muted/40 whitespace-normal">
												<div className="max-w-[260px] overflow-x-auto sm:max-w-none">
													<pre className="thin-scrollbar overflow-x-auto rounded-control bg-container p-3 font-mono text-2xs">
														{JSON.stringify(
															{
																actor_id: row.actor_id,
																changes: row.changes,
																crud_action: row.crud_action,
																entity_id: row.entity_id,
																entity_type: row.entity_type,
																metadata: row.metadata,
																new_state: row.new_state,
																previous_state: row.previous_state,
																request_id: row.request_id,
																trace_id: row.trace_id,
															},
															null,
															2,
														)}
													</pre>
												</div>
											</TableCell>
										</TableRow>
									)}
								</Fragment>
							))}
						</TableBody>
					</Table>
				)}
				<p className="border-t border-border pt-3 font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">
					Showing {plural(rows.length, "audit event")} · limit 200 · newest first
				</p>
			</Card>
		</div>
	);
}
