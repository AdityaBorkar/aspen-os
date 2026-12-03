import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

import { EmptyState, PageHeader } from "../components/page";
import { Alert } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardTitle } from "../components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../components/ui/table";
import type { ContractorRow } from "../lib/console";
import { plural } from "../lib/format";

const fetchContractors = createServerFn({ method: "GET" }).handler(async () => {
	const { listContractors } = await import("../lib/console");
	return listContractors();
});

const createContractorFn = createServerFn({ method: "POST" })
	.validator(
		(data: unknown) =>
			data as {
				name: string;
				email?: string;
				company?: string;
				phone?: string;
				notes?: string;
			},
	)
	.handler(async ({ data }) => {
		const { createContractor } = await import("../lib/console");
		return createContractor(data);
	});

const updateContractorFn = createServerFn({ method: "POST" })
	.validator(
		(data: unknown) =>
			data as {
				id: string;
				patch: {
					name?: string;
					email?: string | null;
					company?: string | null;
					phone?: string | null;
					notes?: string | null;
				};
			},
	)
	.handler(async ({ data }) => {
		const { updateContractor } = await import("../lib/console");
		return updateContractor(data.id, data.patch);
	});

const deleteContractorFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { id: string })
	.handler(async ({ data }) => {
		const { deleteContractor } = await import("../lib/console");
		return deleteContractor(data.id);
	});

export const Route = createFileRoute("/contractors")({
	component: ContractorsPage,
	head: () => ({ meta: [{ title: "Contractors · Aspen OS Console" }] }),
	loader: () => fetchContractors(),
});

function ContractorsPage() {
	const router = useRouter();
	const contractors = Route.useLoaderData();
	const [createOpen, setCreateOpen] = useState(false);
	const [editing, setEditing] = useState<ContractorRow | null>(null);
	const [deleting, setDeleting] = useState<ContractorRow | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function refresh() {
		await router.invalidate();
	}

	async function onDelete(id: string) {
		setError(null);
		try {
			await deleteContractorFn({ data: { id } });
			setDeleting(null);
			await refresh();
		} catch (error_) {
			setError(error_ instanceof Error ? error_.message : "Delete failed");
		}
	}

	return (
		<div className="flex flex-col gap-4">
			<PageHeader
				eyebrow="Admin"
				title="Contractors"
				description={`${plural(contractors.length, "contractor")} support organizations.`}
				actions={
					<Button onClick={() => setCreateOpen(true)}>
						<PlusIcon /> New contractor
					</Button>
				}
			/>
			{error && (
				<Alert variant="destructive">
					<p className="text-sm">{error}</p>
				</Alert>
			)}
			<Card className="gap-3">
				<div className="flex items-center justify-between">
					<CardTitle>Contractors</CardTitle>
					<Badge variant="secondary">{contractors.length}</Badge>
				</div>
				{contractors.length === 0 ? (
					<EmptyState
						action={
							<Button onClick={() => setCreateOpen(true)}>
								<PlusIcon /> New contractor
							</Button>
						}
						message="No contractors yet."
					/>
				) : (
					<Table aria-label="Contractors">
						<TableHeader>
							<TableRow>
								<TableHead>Name</TableHead>
								<TableHead className="max-lg:hidden">Email</TableHead>
								<TableHead className="text-right">Actions</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{contractors.map((contractor) => (
								<TableRow key={contractor.id}>
									<TableCell className="font-medium">{contractor.name}</TableCell>
									<TableCell className="font-mono text-xs text-muted-foreground max-lg:hidden">
										{contractor.email}
									</TableCell>
									<TableCell className="text-right">
										<div className="flex justify-end gap-1">
											<Button
												variant="ghost"
												size="sm"
												aria-label={`Edit ${contractor.name}`}
												onClick={() => {
													setError(null);
													setEditing(contractor);
												}}
											>
												<PencilIcon /> <span className="hidden sm:inline">Edit</span>
											</Button>
											<Button
												variant="ghost"
												size="sm"
												aria-label={`Delete ${contractor.name}`}
												onClick={() => {
													setError(null);
													setDeleting(contractor);
												}}
											>
												<Trash2Icon /> <span className="hidden sm:inline">Delete</span>
											</Button>
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				)}
			</Card>

			<Dialog open={createOpen} onOpenChange={setCreateOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>New contractor</DialogTitle>
						<DialogDescription>
							Contact profile for an implementation partner. Contractors never log in.
						</DialogDescription>
					</DialogHeader>
					<CreateContractorForm
						onClose={() => setCreateOpen(false)}
						onSaved={async () => {
							setCreateOpen(false);
							await refresh();
						}}
					/>
				</DialogContent>
			</Dialog>

			<Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Edit contractor</DialogTitle>
					</DialogHeader>
					{editing && (
						<EditContractorForm
							key={editing.id}
							contractor={editing}
							onClose={() => setEditing(null)}
							onSaved={async () => {
								setEditing(null);
								await refresh();
							}}
						/>
					)}
				</DialogContent>
			</Dialog>

			<Dialog open={deleting !== null} onOpenChange={(open) => !open && setDeleting(null)}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Delete contractor</DialogTitle>
						<DialogDescription>
							{deleting ? `Remove "${deleting.name}"? Its organizations become unassigned.` : null}
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button type="button" variant="outline" onClick={() => setDeleting(null)}>
							Cancel
						</Button>
						<Button
							type="button"
							variant="destructive"
							onClick={() => deleting && onDelete(deleting.id)}
						>
							Delete
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}

function CreateContractorForm({
	onClose,
	onSaved,
}: {
	onClose: () => void;
	onSaved: () => Promise<void>;
}) {
	const [form, setForm] = useState({ company: "", email: "", name: "", notes: "", phone: "" });
	const [formError, setFormError] = useState<string | null>(null);
	const [saving, setSaving] = useState(false);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		if (!form.name.trim()) {
			setFormError("Name is required.");
			return;
		}
		if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email)) {
			setFormError("Enter a valid email address.");
			return;
		}
		setSaving(true);
		try {
			await createContractorFn({
				data: {
					company: form.company.trim() || undefined,
					email: form.email.trim() || undefined,
					name: form.name.trim(),
					notes: form.notes.trim() || undefined,
					phone: form.phone.trim() || undefined,
				},
			});
			await onSaved();
		} catch (error) {
			setFormError(error instanceof Error ? error.message : "Create failed");
		} finally {
			setSaving(false);
		}
	}

	return (
		<form noValidate onSubmit={onSubmit} className="grid gap-3">
			{formError && (
				<Alert variant="destructive">
					<p className="text-sm">{formError}</p>
				</Alert>
			)}
			<div className="grid gap-1.5">
				<Label htmlFor="contractor-name">Name *</Label>
				<Input
					id="contractor-name"
					placeholder="Acme Integrators"
					value={form.name}
					onChange={(e) => setForm({ ...form, name: e.target.value })}
					required
				/>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="contractor-email">Email</Label>
				<Input
					id="contractor-email"
					placeholder="ops@acme.test"
					type="email"
					value={form.email}
					onChange={(e) => setForm({ ...form, email: e.target.value })}
				/>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="contractor-company">Company</Label>
				<Input
					id="contractor-company"
					placeholder="Acme Inc."
					value={form.company}
					onChange={(e) => setForm({ ...form, company: e.target.value })}
				/>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="contractor-phone">Phone</Label>
				<Input
					id="contractor-phone"
					placeholder="+1 555-0100"
					type="tel"
					value={form.phone}
					onChange={(e) => setForm({ ...form, phone: e.target.value })}
				/>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="contractor-notes">Notes</Label>
				<Input
					id="contractor-notes"
					placeholder="Primary contact, onboarding support"
					value={form.notes}
					onChange={(e) => setForm({ ...form, notes: e.target.value })}
				/>
			</div>
			<DialogFooter>
				<Button type="button" variant="outline" onClick={onClose}>
					Cancel
				</Button>
				<Button type="submit" disabled={saving}>
					{saving ? "Creating…" : "Create"}
				</Button>
			</DialogFooter>
		</form>
	);
}

function EditContractorForm({
	onClose,
	onSaved,
	contractor,
}: {
	onClose: () => void;
	onSaved: () => Promise<void>;
	contractor: ContractorRow;
}) {
	const [form, setForm] = useState({
		company: contractor.company ?? "",
		email: contractor.email ?? "",
		name: contractor.name,
		notes: contractor.notes ?? "",
		phone: contractor.phone ?? "",
	});
	const [formError, setFormError] = useState<string | null>(null);
	const [saving, setSaving] = useState(false);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		if (!form.name.trim()) {
			setFormError("Name is required.");
			return;
		}
		if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email)) {
			setFormError("Enter a valid email address.");
			return;
		}
		setSaving(true);
		try {
			await updateContractorFn({
				data: {
					id: contractor.id,
					patch: {
						company: form.company.trim() || null,
						email: form.email.trim() || null,
						name: form.name.trim(),
						notes: form.notes.trim() || null,
						phone: form.phone.trim() || null,
					},
				},
			});
			await onSaved();
		} catch (error) {
			setFormError(error instanceof Error ? error.message : "Update failed");
		} finally {
			setSaving(false);
		}
	}

	return (
		<form noValidate onSubmit={onSubmit} className="grid gap-3">
			{formError && (
				<Alert variant="destructive">
					<p className="text-sm">{formError}</p>
				</Alert>
			)}
			<div className="grid gap-1.5">
				<Label htmlFor="contractor-name">Name *</Label>
				<Input
					id="contractor-name"
					value={form.name}
					onChange={(e) => setForm({ ...form, name: e.target.value })}
					required
				/>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="contractor-email">Email</Label>
				<Input
					id="contractor-email"
					type="email"
					value={form.email}
					onChange={(e) => setForm({ ...form, email: e.target.value })}
				/>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="contractor-company">Company</Label>
				<Input
					id="contractor-company"
					value={form.company}
					onChange={(e) => setForm({ ...form, company: e.target.value })}
				/>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="contractor-phone">Phone</Label>
				<Input
					id="contractor-phone"
					type="tel"
					value={form.phone}
					onChange={(e) => setForm({ ...form, phone: e.target.value })}
				/>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="contractor-notes">Notes</Label>
				<Input
					id="contractor-notes"
					value={form.notes}
					onChange={(e) => setForm({ ...form, notes: e.target.value })}
				/>
			</div>
			<DialogFooter>
				<Button type="button" variant="outline" onClick={onClose}>
					Cancel
				</Button>
				<Button type="submit" disabled={saving}>
					{saving ? "Saving…" : "Save"}
				</Button>
			</DialogFooter>
		</form>
	);
}
