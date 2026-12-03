import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

import { EmptyState, PageHeader } from "../components/page";
import { Alert } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardDescription, CardTitle } from "../components/ui/card";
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
import type { UserRow } from "../lib/console";
import { plural } from "../lib/format";

const fetchUsers = createServerFn({ method: "GET" }).handler(async () => {
	const { listUsers } = await import("../lib/console");
	return listUsers();
});

const createUserFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { email: string; name: string; password: string })
	.handler(async ({ data }) => {
		const { createUser } = await import("../lib/console");
		return createUser(data);
	});

const updateUserFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { id: string; patch: { name?: string } })
	.handler(async ({ data }) => {
		const { updateUser } = await import("../lib/console");
		return updateUser(data.id, data.patch);
	});

const deleteUserFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { id: string })
	.handler(async ({ data }) => {
		const { deleteUser } = await import("../lib/console");
		return deleteUser(data.id);
	});

export const Route = createFileRoute("/users")({
	component: UsersPage,
	head: () => ({ meta: [{ title: "Users · Aspen OS Console" }] }),
	loader: () => fetchUsers(),
});

function UsersPage() {
	const router = useRouter();
	const users = Route.useLoaderData();
	const [createOpen, setCreateOpen] = useState(false);
	const [editing, setEditing] = useState<UserRow | null>(null);
	const [deleting, setDeleting] = useState<UserRow | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function refresh() {
		await router.invalidate();
	}

	async function onDelete(id: string) {
		setError(null);
		try {
			await deleteUserFn({ data: { id } });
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
				title="Users"
				description={`${plural(users.length, "console user")} across tenants.`}
				actions={
					<Button onClick={() => setCreateOpen(true)}>
						<PlusIcon /> New user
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
					<CardTitle>Console directory</CardTitle>
					<Badge variant="secondary">{users.length}</Badge>
				</div>
				{users.length === 0 ? (
					<EmptyState
						action={
							<Button onClick={() => setCreateOpen(true)}>
								<PlusIcon /> New user
							</Button>
						}
						message="No console users yet."
					/>
				) : (
					<Table aria-label="Console users">
						<TableHeader>
							<TableRow>
								<TableHead>Name</TableHead>
								<TableHead className="max-lg:hidden">Email</TableHead>
								<TableHead className="text-right">Actions</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{users.map((user) => (
								<TableRow key={user.id}>
									<TableCell className="font-medium">{user.name}</TableCell>
									<TableCell className="font-mono text-xs text-muted-foreground max-lg:hidden">
										{user.email}
									</TableCell>
									<TableCell className="text-right">
										<div className="flex justify-end gap-1">
											<Button variant="ghost" size="sm" onClick={() => setEditing(user)}>
												<PencilIcon /> Edit
											</Button>
											<Button
												variant="ghost"
												size="sm"
												className="text-danger hover:text-danger"
												onClick={() => setDeleting(user)}
											>
												<Trash2Icon /> Delete
											</Button>
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				)}
			</Card>

			<Dialog open={createOpen} onOpenChange={(open) => setCreateOpen(open)}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>New user</DialogTitle>
						<DialogDescription>Create a console user.</DialogDescription>
					</DialogHeader>
					<CreateUserForm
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
						<DialogTitle>Edit user</DialogTitle>
						<DialogDescription className="font-mono text-2xs">{editing?.email}</DialogDescription>
					</DialogHeader>
					{editing && (
						<EditUserForm
							key={editing.id}
							user={editing}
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
						<DialogTitle>Delete user?</DialogTitle>
						<DialogDescription>
							{deleting?.name} ({deleting?.email}) will lose console access. This cannot be undone.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button variant="outline" onClick={() => setDeleting(null)}>
							Cancel
						</Button>
						<Button variant="destructive" onClick={() => deleting && void onDelete(deleting.id)}>
							Delete
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}

function CreateUserForm({
	onClose,
	onSaved,
}: {
	onClose: () => void;
	onSaved: () => Promise<void>;
}) {
	const [form, setForm] = useState({ email: "", name: "", password: "" });
	const [formError, setFormError] = useState<string | null>(null);
	const [invalidFields, setInvalidFields] = useState<string[]>([]);
	const [saving, setSaving] = useState(false);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		setInvalidFields([]);
		const missing = [
			!form.name.trim() ? { id: "new-user-name", label: "Name" } : null,
			!form.email.trim() ? { id: "new-user-email", label: "Email" } : null,
			!form.password ? { id: "new-user-password", label: "Password" } : null,
		].filter((field) => field !== null);
		if (missing.length > 0) {
			setFormError(`Add ${missing.map((field) => field.label).join(", ")}.`);
			setInvalidFields(missing.map((field) => field.id));
			document.getElementById(missing[0]?.id ?? "")?.focus();
			return;
		}
		if (!/^\S+@\S+\.\S+$/.test(form.email)) {
			setFormError("Enter a valid email address.");
			setInvalidFields(["new-user-email"]);
			document.getElementById("new-user-email")?.focus();
			return;
		}
		if (form.password.length < 8) {
			setFormError("Use at least 8 characters for the password.");
			setInvalidFields(["new-user-password"]);
			document.getElementById("new-user-password")?.focus();
			return;
		}
		setSaving(true);
		try {
			await createUserFn({ data: form });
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
				<Alert variant="destructive" id="new-user-form-error">
					<p className="text-sm">{formError}</p>
				</Alert>
			)}
			<div className="grid gap-1.5">
				<Label htmlFor="new-user-name">
					Name{" "}
					<span aria-hidden="true" className="text-brand">
						*
					</span>
				</Label>
				<Input
					id="new-user-name"
					aria-invalid={invalidFields.includes("new-user-name") || undefined}
					aria-describedby={
						invalidFields.includes("new-user-name") ? "new-user-form-error" : undefined
					}
					placeholder="Ada Lovelace"
					value={form.name}
					onChange={(e) => setForm({ ...form, name: e.target.value })}
					required
				/>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="new-user-email">
					Email{" "}
					<span aria-hidden="true" className="text-brand">
						*
					</span>
				</Label>
				<Input
					id="new-user-email"
					aria-invalid={invalidFields.includes("new-user-email") || undefined}
					aria-describedby={
						invalidFields.includes("new-user-email") ? "new-user-form-error" : undefined
					}
					placeholder="ada@acme.test"
					type="email"
					value={form.email}
					onChange={(e) => setForm({ ...form, email: e.target.value })}
					required
				/>
			</div>
			<div className="grid gap-1.5">
				<Label htmlFor="new-user-password">
					Password{" "}
					<span aria-hidden="true" className="text-brand">
						*
					</span>
				</Label>
				<Input
					id="new-user-password"
					aria-invalid={invalidFields.includes("new-user-password") || undefined}
					aria-describedby={
						invalidFields.includes("new-user-password")
							? "new-user-form-error new-user-password-hint"
							: "new-user-password-hint"
					}
					placeholder="At least 8 characters"
					type="password"
					value={form.password}
					onChange={(e) => setForm({ ...form, password: e.target.value })}
					required
				/>
				<p className="text-2xs text-muted-foreground" id="new-user-password-hint">
					Minimum 8 characters.
				</p>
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

function EditUserForm({
	onClose,
	onSaved,
	user,
}: {
	onClose: () => void;
	onSaved: () => Promise<void>;
	user: UserRow;
}) {
	const [name, setName] = useState(user.name);
	const [formError, setFormError] = useState<string | null>(null);
	const [invalidName, setInvalidName] = useState(false);
	const [saving, setSaving] = useState(false);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		setInvalidName(false);
		if (!name.trim()) {
			setFormError("Name is required.");
			setInvalidName(true);
			document.getElementById("edit-user-name")?.focus();
			return;
		}
		setSaving(true);
		try {
			await updateUserFn({ data: { id: user.id, patch: { name } } });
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
				<Alert variant="destructive" id="edit-user-form-error">
					<p className="text-sm">{formError}</p>
				</Alert>
			)}
			<div className="grid gap-1.5">
				<Label htmlFor="edit-user-name">
					Name{" "}
					<span aria-hidden="true" className="text-brand">
						*
					</span>
				</Label>
				<Input
					id="edit-user-name"
					aria-invalid={invalidName || undefined}
					aria-describedby={invalidName ? "edit-user-form-error" : undefined}
					value={name}
					onChange={(e) => setName(e.target.value)}
					required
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
			<CardDescription className="hidden">{user.id}</CardDescription>
		</form>
	);
}
