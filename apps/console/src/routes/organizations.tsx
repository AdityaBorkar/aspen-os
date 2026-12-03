import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { PencilIcon, PlusIcon, Trash2Icon, UsersIcon } from "lucide-react";
import { useEffect, useState } from "react";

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
import type { OrganizationMemberRow, OrganizationRow, UserRow } from "../lib/console";
import { plural } from "../lib/format";

const ORG_STATUSES = ["onboarding", "active", "suspended", "churned"] as const;

const fetchOrganizations = createServerFn({ method: "GET" }).handler(async () => {
	const { listOrganizations, listContractors, listUsers } = await import("../lib/console");
	const [organizations, contractors, users] = await Promise.all([
		listOrganizations(),
		listContractors(),
		listUsers(),
	]);
	return { contractors, organizations, users };
});

const createOrganizationFn = createServerFn({ method: "POST" })
	.validator(
		(data: unknown) =>
			data as {
				name: string;
				slug: string;
				plan?: string | null;
				contractorId?: string | null;
				userId: string;
			},
	)
	.handler(async ({ data }) => {
		const { createOrganization } = await import("../lib/console");
		return createOrganization(data);
	});

const updateOrganizationFn = createServerFn({ method: "POST" })
	.validator(
		(data: unknown) =>
			data as {
				id: string;
				patch: {
					name?: string;
					slug?: string;
					plan?: string | null;
					contractorId?: string | null;
					status?: (typeof ORG_STATUSES)[number];
					suspendedReason?: string | null;
				};
			},
	)
	.handler(async ({ data }) => {
		const { updateOrganization } = await import("../lib/console");
		return updateOrganization(data.id, data.patch);
	});

const deleteOrganizationFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { id: string })
	.handler(async ({ data }) => {
		const { deleteOrganization } = await import("../lib/console");
		return deleteOrganization(data.id);
	});

const fetchMembersFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { organizationId: string })
	.handler(async ({ data }) => {
		const { listOrganizationMembers } = await import("../lib/console");
		return listOrganizationMembers(data.organizationId);
	});

const addMemberFn = createServerFn({ method: "POST" })
	.validator(
		(data: unknown) => data as { organizationId: string; userId: string; role: "admin" | "member" },
	)
	.handler(async ({ data }) => {
		const { addOrganizationMember } = await import("../lib/console");
		return addOrganizationMember(data);
	});

const updateMemberFn = createServerFn({ method: "POST" })
	.validator(
		(data: unknown) => data as { organizationId: string; userId: string; role: "admin" | "member" },
	)
	.handler(async ({ data }) => {
		const { updateOrganizationMember } = await import("../lib/console");
		return updateOrganizationMember(data.organizationId, data.userId, data.role);
	});

const removeMemberFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { organizationId: string; userId: string })
	.handler(async ({ data }) => {
		const { removeOrganizationMember } = await import("../lib/console");
		return removeOrganizationMember(data.organizationId, data.userId);
	});

export const Route = createFileRoute("/organizations")({
	component: OrganizationsPage,
	head: () => ({ meta: [{ title: "Organizations · Aspen OS Console" }] }),
	loader: () => fetchOrganizations(),
});

type Loaded = Awaited<ReturnType<typeof fetchOrganizations>>;

function OrganizationsPage() {
	const router = useRouter();
	const { organizations, contractors, users } = Route.useLoaderData();
	const [createOpen, setCreateOpen] = useState(false);
	const [editing, setEditing] = useState<OrganizationRow | null>(null);
	const [deleting, setDeleting] = useState<OrganizationRow | null>(null);
	const [membersOf, setMembersOf] = useState<OrganizationRow | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function refresh() {
		await router.invalidate();
	}

	async function onDelete(id: string) {
		setError(null);
		try {
			await deleteOrganizationFn({ data: { id } });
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
				title="Organizations"
				description={`${plural(organizations.length, "organization")} with isolated databases, members, and contractors.`}
				actions={
					<Button onClick={() => setCreateOpen(true)}>
						<PlusIcon /> New organization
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
					<CardTitle>Organizations</CardTitle>
					<Badge variant="secondary">{organizations.length}</Badge>
				</div>
				{organizations.length === 0 ? (
					<EmptyState
						action={
							<Button onClick={() => setCreateOpen(true)}>
								<PlusIcon /> New organization
							</Button>
						}
						message="No organizations yet."
					/>
				) : (
					<Table aria-label="Organizations">
						<TableHeader>
							<TableRow>
								<TableHead>Name</TableHead>
								<TableHead className="max-lg:hidden">Slug</TableHead>
								<TableHead>Status</TableHead>
								<TableHead className="text-right">Actions</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{organizations.map((org) => (
								<TableRow key={org.id}>
									<TableCell className="font-medium">{org.name}</TableCell>
									<TableCell className="font-mono text-xs text-muted-foreground max-lg:hidden">
										{org.slug}
									</TableCell>
									<TableCell>
										<Badge variant="outline">{String(org.status)}</Badge>
									</TableCell>
									<TableCell className="text-right">
										<div className="flex justify-end gap-1">
											<Button
												variant="ghost"
												size="sm"
												aria-label={`Members of ${org.name}`}
												onClick={() => setMembersOf(org)}
											>
												<UsersIcon /> <span className="hidden sm:inline">Members</span>
											</Button>
											<Button
												variant="ghost"
												size="sm"
												aria-label={`Edit ${org.name}`}
												onClick={() => {
													setError(null);
													setEditing(org);
												}}
											>
												<PencilIcon /> <span className="hidden sm:inline">Edit</span>
											</Button>
											<Button
												variant="ghost"
												size="sm"
												aria-label={`Delete ${org.name}`}
												onClick={() => {
													setError(null);
													setDeleting(org);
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
						<DialogTitle>New organization</DialogTitle>
						<DialogDescription>
							Provisions an isolated database and bucket for the organization.
						</DialogDescription>
					</DialogHeader>
					<CreateOrganizationForm
						contractors={contractors}
						users={users}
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
						<DialogTitle>Edit organization</DialogTitle>
					</DialogHeader>
					{editing && (
						<EditOrganizationForm
							key={editing.id}
							organization={editing}
							contractors={contractors}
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
						<DialogTitle>Delete organization</DialogTitle>
						<DialogDescription>
							{deleting
								? `Remove "${deleting.name}" with its memberships? Its database and bucket are kept.`
								: null}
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

			<Dialog open={membersOf !== null} onOpenChange={(open) => !open && setMembersOf(null)}>
				<DialogContent className="max-w-2xl">
					<DialogHeader>
						<DialogTitle>Members{membersOf ? ` — ${membersOf.name}` : ""}</DialogTitle>
					</DialogHeader>
					{membersOf && (
						<MembersManager
							key={membersOf.id}
							organizationId={membersOf.id}
							users={users}
							onChanged={refresh}
						/>
					)}
				</DialogContent>
			</Dialog>
		</div>
	);
}

function contractorName(contractors: Loaded["contractors"], id: string | null | undefined) {
	if (!id) {
		return null;
	}
	return contractors.find((contractor) => contractor.id === id)?.name ?? id;
}

function CreateOrganizationForm({
	onClose,
	onSaved,
	contractors,
	users,
}: {
	onClose: () => void;
	onSaved: () => Promise<void>;
	contractors: Loaded["contractors"];
	users: UserRow[];
}) {
	const [form, setForm] = useState({
		contractorId: "",
		name: "",
		plan: "",
		slug: "",
		userId: "",
	});
	const [formError, setFormError] = useState<string | null>(null);
	const [saving, setSaving] = useState(false);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		if (!form.name.trim() || !form.slug.trim() || !form.userId) {
			setFormError("Name, slug, and owner are required.");
			return;
		}
		setSaving(true);
		try {
			await createOrganizationFn({
				data: {
					contractorId: form.contractorId || null,
					name: form.name,
					plan: form.plan || null,
					slug: form.slug,
					userId: form.userId,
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
			<div className="grid grid-cols-2 gap-3">
				<div className="grid gap-1.5">
					<Label htmlFor="new-org-name">Name *</Label>
					<Input
						id="new-org-name"
						placeholder="Acme"
						value={form.name}
						onChange={(e) => setForm({ ...form, name: e.target.value })}
						required
					/>
				</div>
				<div className="grid gap-1.5">
					<Label htmlFor="new-org-slug">Slug *</Label>
					<Input
						id="new-org-slug"
						placeholder="acme"
						value={form.slug}
						onChange={(e) => setForm({ ...form, slug: e.target.value })}
						required
					/>
				</div>
			</div>
			<div className="grid grid-cols-2 gap-3">
				<div className="grid gap-1.5">
					<Label htmlFor="new-org-plan">Plan</Label>
					<Input
						id="new-org-plan"
						placeholder="Optional"
						value={form.plan}
						onChange={(e) => setForm({ ...form, plan: e.target.value })}
					/>
				</div>
				<div className="grid gap-1.5">
					<Label htmlFor="new-org-owner">Owner *</Label>
					<Select value={form.userId} onValueChange={(v) => setForm({ ...form, userId: v ?? "" })}>
						<SelectTrigger id="new-org-owner" className="w-full">
							<SelectValue placeholder="Select a user" />
						</SelectTrigger>
						<SelectContent>
							{users.map((user) => (
								<SelectItem key={user.id} value={user.id}>
									{user.name} ({user.email})
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="new-org-contractor">Contractor</Label>
				<Select
					value={form.contractorId}
					onValueChange={(v) => setForm({ ...form, contractorId: v ?? "" })}
				>
					<SelectTrigger id="new-org-contractor" className="w-full">
						<SelectValue placeholder="None" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="">None</SelectItem>
						{contractors.map((contractor) => (
							<SelectItem key={contractor.id} value={contractor.id}>
								{contractor.name} ({contractor.email})
							</SelectItem>
						))}
					</SelectContent>
				</Select>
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

function EditOrganizationForm({
	onClose,
	onSaved,
	organization,
	contractors,
}: {
	onClose: () => void;
	onSaved: () => Promise<void>;
	organization: OrganizationRow;
	contractors: Loaded["contractors"];
}) {
	const [form, setForm] = useState({
		contractorId: organization.contractorId ?? "",
		name: organization.name,
		plan: organization.plan ?? "",
		slug: organization.slug,
		status: String(organization.status ?? "active"),
		suspendedReason: organization.suspendedReason ?? "",
	});
	const [formError, setFormError] = useState<string | null>(null);
	const [saving, setSaving] = useState(false);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		if (!form.name.trim() || !form.slug.trim()) {
			setFormError("Name and slug are required.");
			return;
		}
		setSaving(true);
		try {
			await updateOrganizationFn({
				data: {
					id: organization.id,
					patch: {
						contractorId: form.contractorId || null,
						name: form.name,
						plan: form.plan || null,
						slug: form.slug,
						status: form.status as (typeof ORG_STATUSES)[number],
						suspendedReason: form.suspendedReason || null,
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
			<div className="grid grid-cols-2 gap-3">
				<div className="grid gap-1.5">
					<Label htmlFor="edit-org-name">Name *</Label>
					<Input
						id="edit-org-name"
						value={form.name}
						onChange={(e) => setForm({ ...form, name: e.target.value })}
						required
					/>
				</div>
				<div className="grid gap-1.5">
					<Label htmlFor="edit-org-slug">Slug *</Label>
					<Input
						id="edit-org-slug"
						value={form.slug}
						onChange={(e) => setForm({ ...form, slug: e.target.value })}
						required
					/>
				</div>
			</div>
			<div className="grid grid-cols-2 gap-3">
				<div className="grid gap-1.5">
					<Label htmlFor="edit-org-plan">Plan</Label>
					<Input
						id="edit-org-plan"
						placeholder="Optional"
						value={form.plan}
						onChange={(e) => setForm({ ...form, plan: e.target.value })}
					/>
				</div>
				<div className="grid gap-1.5">
					<Label htmlFor="edit-org-status">Status</Label>
					<Select
						value={form.status}
						onValueChange={(v) => setForm({ ...form, status: v ?? "active" })}
					>
						<SelectTrigger id="edit-org-status" className="w-full">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							{ORG_STATUSES.map((s) => (
								<SelectItem key={s} value={s}>
									{s}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
			</div>
			{form.status === "suspended" && (
				<div className="grid gap-1.5">
					<Label htmlFor="edit-org-reason">Suspension reason</Label>
					<Input
						id="edit-org-reason"
						value={form.suspendedReason}
						onChange={(e) => setForm({ ...form, suspendedReason: e.target.value })}
					/>
				</div>
			)}
			<div className="grid gap-1.5">
				<Label htmlFor="edit-org-contractor">Contractor</Label>
				<Select
					value={form.contractorId}
					onValueChange={(v) => setForm({ ...form, contractorId: v ?? "" })}
				>
					<SelectTrigger id="edit-org-contractor" className="w-full">
						<SelectValue placeholder="None" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="">None</SelectItem>
						{contractors.map((contractor) => (
							<SelectItem key={contractor.id} value={contractor.id}>
								{contractor.name} ({contractor.email})
							</SelectItem>
						))}
					</SelectContent>
				</Select>
				{organization.contractorId && (
					<p className="text-xs text-muted-foreground">
						Currently:{" "}
						{contractorName(contractors, organization.contractorId) ?? organization.contractorId}
					</p>
				)}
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

function MembersManager({
	organizationId,
	users,
	onChanged,
}: {
	organizationId: string;
	users: UserRow[];
	onChanged: () => Promise<void>;
}) {
	const [members, setMembers] = useState<OrganizationMemberRow[] | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [userId, setUserId] = useState("");
	const [role, setRole] = useState<"admin" | "member">("member");

	async function load() {
		try {
			setMembers(await fetchMembersFn({ data: { organizationId } }));
		} catch (error_) {
			setError(error_ instanceof Error ? error_.message : "Failed to load members");
		}
	}

	useEffect(() => {
		void load();
	}, [organizationId]);

	async function onAdd(event: React.FormEvent) {
		event.preventDefault();
		setError(null);
		if (!userId) {
			setError("Select a user to add.");
			return;
		}
		try {
			await addMemberFn({ data: { organizationId, role, userId } });
			setUserId("");
			await load();
			await onChanged();
		} catch (error_) {
			setError(error_ instanceof Error ? error_.message : "Add failed");
		}
	}

	async function onRoleChange(memberUserId: string, next: "admin" | "member") {
		setError(null);
		try {
			await updateMemberFn({ data: { organizationId, role: next, userId: memberUserId } });
			await load();
		} catch (error_) {
			setError(error_ instanceof Error ? error_.message : "Update failed");
		}
	}

	async function onRemove(memberUserId: string) {
		setError(null);
		try {
			await removeMemberFn({ data: { organizationId, userId: memberUserId } });
			await load();
		} catch (error_) {
			setError(error_ instanceof Error ? error_.message : "Remove failed");
		}
	}

	const memberUserIds = new Set((members ?? []).map((member) => member.userId));
	const candidates = users.filter((user) => !memberUserIds.has(user.id));

	return (
		<div className="grid gap-3">
			{error && (
				<Alert variant="destructive">
					<p className="text-sm">{error}</p>
				</Alert>
			)}
			{members === null ? (
				<p className="text-sm text-muted-foreground">Loading members…</p>
			) : members.length === 0 ? (
				<p className="text-sm text-muted-foreground">No members yet.</p>
			) : (
				<Table aria-label="Organization members">
					<TableHeader>
						<TableRow>
							<TableHead>Name</TableHead>
							<TableHead>Role</TableHead>
							<TableHead className="text-right">Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{members.map((member) => (
							<TableRow key={member.id}>
								<TableCell className="font-medium">
									{member.name}{" "}
									<span className="text-xs text-muted-foreground">({member.email})</span>
								</TableCell>
								<TableCell>
									<Select
										value={member.role}
										onValueChange={(v) => v && onRoleChange(member.userId, v as "admin" | "member")}
									>
										<SelectTrigger aria-label={`Role for ${member.name}`} className="w-28">
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="admin">admin</SelectItem>
											<SelectItem value="member">member</SelectItem>
										</SelectContent>
									</Select>
								</TableCell>
								<TableCell className="text-right">
									<Button variant="ghost" size="sm" onClick={() => onRemove(member.userId)}>
										Remove
									</Button>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			)}
			<form onSubmit={onAdd} className="flex items-end gap-2">
				<div className="grid flex-1 gap-1.5">
					<Label htmlFor="member-user">Add member</Label>
					<Select value={userId} onValueChange={(v) => setUserId(v ?? "")}>
						<SelectTrigger id="member-user" className="w-full">
							<SelectValue placeholder="Select a user" />
						</SelectTrigger>
						<SelectContent>
							{candidates.map((user) => (
								<SelectItem key={user.id} value={user.id}>
									{user.name} ({user.email})
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
				<div className="grid gap-1.5">
					<Label htmlFor="member-role">Role</Label>
					<Select value={role} onValueChange={(v) => v && setRole(v)}>
						<SelectTrigger id="member-role" className="w-28">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="admin">admin</SelectItem>
							<SelectItem value="member">member</SelectItem>
						</SelectContent>
					</Select>
				</div>
				<Button type="submit">Add</Button>
			</form>
		</div>
	);
}
