import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";

import type { UserRow } from "../lib/console";
import { Dialog } from "../lib/dialog";

const fetchUsers = createServerFn({ method: "GET" }).handler(async () => {
	const { listUsers } = await import("../lib/console");
	return listUsers();
});

const createUserFn = createServerFn({ method: "POST" })
	.validator(
		(data: unknown) =>
			data as { email: string; name: string; password: string; role: string; spId?: string | null },
	)
	.handler(async ({ data }) => {
		const { createUser } = await import("../lib/console");
		return createUser(data);
	});

const updateUserFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { id: string; patch: { name?: string; role?: string } })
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
	loader: () => fetchUsers(),
});

const ROLES = ["platform_admin", "tenant_admin", "tenant_user", "sp_user"];

function UsersPage() {
	const router = useRouter();
	const users = Route.useLoaderData();
	const [createOpen, setCreateOpen] = useState(false);
	const [editing, setEditing] = useState<UserRow | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function refresh() {
		await router.invalidate();
	}

	async function onDelete(id: string) {
		if (!globalThis.confirm("Delete this user?")) {
			return;
		}
		setError(null);
		try {
			await deleteUserFn({ data: { id } });
			await refresh();
		} catch (failure) {
			setError(failure instanceof Error ? failure.message : "Delete failed");
		}
	}

	return (
		<div>
			<div className="flex items-center justify-between">
				<h1 className="text-display-sm font-semibold tracking-tight">Users</h1>
				<button
					type="button"
					className="rounded-control bg-brand px-3 py-2 text-sm font-semibold text-white"
					onClick={() => setCreateOpen(true)}
				>
					New user
				</button>
			</div>
			{error && (
				<p className="mt-4 rounded-control border border-danger px-3 py-2 text-sm text-danger">
					{error}
				</p>
			)}
			<section className="mt-4 rounded-card border bg-card p-5">
				<h2 className="font-semibold">Records ({users.length})</h2>
				{users.length === 0 ? (
					<p className="mt-4 text-sm text-muted-foreground">No records found.</p>
				) : (
					<div className="mt-3 overflow-x-auto">
						<table className="w-full text-left text-sm">
							<thead>
								<tr className="text-2xs tracking-wider text-muted-foreground uppercase">
									<th className="pr-4 pb-2 font-semibold">Name</th>
									<th className="pr-4 pb-2 font-semibold">Email</th>
									<th className="pr-4 pb-2 font-semibold">Role</th>
									<th className="pr-4 pb-2 font-semibold">Actions</th>
								</tr>
							</thead>
							<tbody>
								{users.map((user) => (
									<tr key={user.id} className="border-t">
										<td className="py-2 pr-4">{user.name}</td>
										<td className="py-2 pr-4 font-mono text-2xs">{user.email}</td>
										<td className="py-2 pr-4 font-mono text-2xs">{user.role}</td>
										<td className="flex gap-2 py-2 pr-4">
											<button
												type="button"
												className="text-sm text-brand underline"
												onClick={() => setEditing(user)}
											>
												Edit
											</button>
											<button
												type="button"
												className="text-sm text-danger underline"
												onClick={() => onDelete(user.id)}
											>
												Delete
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</section>
			<Dialog open={createOpen} title="New user" onClose={() => setCreateOpen(false)}>
				<CreateUserForm
					onClose={() => setCreateOpen(false)}
					onSaved={async () => {
						setCreateOpen(false);
						await refresh();
					}}
				/>
			</Dialog>
			<Dialog open={editing !== null} title="Edit user" onClose={() => setEditing(null)}>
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
	const [form, setForm] = useState({ email: "", name: "", password: "", role: "tenant_user" });
	const [formError, setFormError] = useState<string | null>(null);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		try {
			await createUserFn({ data: form });
			await onSaved();
		} catch (failure) {
			setFormError(failure instanceof Error ? failure.message : "Create failed");
		}
	}

	return (
		<form onSubmit={onSubmit} className="grid gap-2">
			{formError && (
				<p className="rounded-control border border-danger px-3 py-2 text-sm text-danger">
					{formError}
				</p>
			)}
			<input
				className="rounded-control border px-3 py-2 text-sm"
				placeholder="Name"
				value={form.name}
				onChange={(event) => setForm({ ...form, name: event.target.value })}
				required
			/>
			<input
				className="rounded-control border px-3 py-2 text-sm"
				placeholder="Email"
				type="email"
				value={form.email}
				onChange={(event) => setForm({ ...form, email: event.target.value })}
				required
			/>
			<input
				className="rounded-control border px-3 py-2 text-sm"
				placeholder="Password"
				type="password"
				value={form.password}
				onChange={(event) => setForm({ ...form, password: event.target.value })}
				required
			/>
			<select
				className="rounded-control border px-3 py-2 text-sm"
				value={form.role}
				onChange={(event) => setForm({ ...form, role: event.target.value })}
			>
				{ROLES.map((role) => (
					<option key={role} value={role}>
						{role}
					</option>
				))}
			</select>
			<div className="mt-2 flex justify-end gap-2">
				<button
					type="button"
					className="rounded-control border px-3 py-2 text-sm"
					onClick={onClose}
				>
					Cancel
				</button>
				<button
					type="submit"
					className="rounded-control bg-brand px-3 py-2 text-sm font-semibold text-white"
				>
					Create
				</button>
			</div>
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
	const [role, setRole] = useState(user.role ?? "tenant_user");
	const [formError, setFormError] = useState<string | null>(null);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		try {
			await updateUserFn({ data: { id: user.id, patch: { name, role } } });
			await onSaved();
		} catch (failure) {
			setFormError(failure instanceof Error ? failure.message : "Update failed");
		}
	}

	return (
		<form onSubmit={onSubmit} className="grid gap-2">
			{formError && (
				<p className="rounded-control border border-danger px-3 py-2 text-sm text-danger">
					{formError}
				</p>
			)}
			<p className="font-mono text-2xs text-muted-foreground">{user.email}</p>
			<input
				className="rounded-control border px-3 py-2 text-sm"
				placeholder="Name"
				value={name}
				onChange={(event) => setName(event.target.value)}
				required
			/>
			<select
				className="rounded-control border px-3 py-2 text-sm"
				value={role}
				onChange={(event) => setRole(event.target.value)}
			>
				{ROLES.map((option) => (
					<option key={option} value={option}>
						{option}
					</option>
				))}
			</select>
			<div className="mt-2 flex justify-end gap-2">
				<button
					type="button"
					className="rounded-control border px-3 py-2 text-sm"
					onClick={onClose}
				>
					Cancel
				</button>
				<button
					type="submit"
					className="rounded-control bg-brand px-3 py-2 text-sm font-semibold text-white"
				>
					Save
				</button>
			</div>
		</form>
	);
}
