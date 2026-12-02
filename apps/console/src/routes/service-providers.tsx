import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";

import type { ServiceProviderRow } from "../lib/console";
import { Dialog } from "../lib/dialog";

const fetchServiceProviders = createServerFn({ method: "GET" }).handler(async () => {
	const { listServiceProviders } = await import("../lib/console");
	return listServiceProviders();
});

const createSpFn = createServerFn({ method: "POST" })
	.validator(
		(data: unknown) =>
			data as {
				name: string;
				slug: string;
				email: string;
				website: string;
				phone?: string | null;
			},
	)
	.handler(async ({ data }) => {
		const { createServiceProvider } = await import("../lib/console");
		return createServiceProvider(data);
	});

const updateSpFn = createServerFn({ method: "POST" })
	.validator(
		(data: unknown) =>
			data as {
				id: string;
				patch: { email?: string; name?: string; phone?: string; slug?: string; website?: string };
			},
	)
	.handler(async ({ data }) => {
		const { updateServiceProvider } = await import("../lib/console");
		return updateServiceProvider(data.id, data.patch);
	});

const setActiveFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { id: string; active: boolean })
	.handler(async ({ data }) => {
		const { setServiceProviderActive } = await import("../lib/console");
		return setServiceProviderActive(data.id, data.active);
	});

export const Route = createFileRoute("/service-providers")({
	component: ServiceProvidersPage,
	loader: () => fetchServiceProviders(),
});

function ServiceProvidersPage() {
	const router = useRouter();
	const providers = Route.useLoaderData();
	const [createOpen, setCreateOpen] = useState(false);
	const [editing, setEditing] = useState<ServiceProviderRow | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function refresh() {
		await router.invalidate();
	}

	async function onToggle(id: string, status: unknown) {
		setError(null);
		try {
			await setActiveFn({ data: { id, active: status !== "active" } });
			await refresh();
		} catch (failure) {
			setError(failure instanceof Error ? failure.message : "Status change failed");
		}
	}

	return (
		<div>
			<div className="flex items-center justify-between">
				<h1 className="text-display-sm font-semibold tracking-tight">Service Providers</h1>
				<button
					type="button"
					className="rounded-control bg-brand px-3 py-2 text-sm font-semibold text-white"
					onClick={() => setCreateOpen(true)}
				>
					New service provider
				</button>
			</div>
			{error && (
				<p className="mt-4 rounded-control border border-danger px-3 py-2 text-sm text-danger">
					{error}
				</p>
			)}
			<section className="mt-4 rounded-card border bg-card p-5">
				<h2 className="font-semibold">Records ({providers.length})</h2>
				{providers.length === 0 ? (
					<p className="mt-4 text-sm text-muted-foreground">No records found.</p>
				) : (
					<div className="mt-3 overflow-x-auto">
						<table className="w-full text-left text-sm">
							<thead>
								<tr className="text-2xs tracking-wider text-muted-foreground uppercase">
									<th className="pr-4 pb-2 font-semibold">Name</th>
									<th className="pr-4 pb-2 font-semibold">Slug</th>
									<th className="pr-4 pb-2 font-semibold">Status</th>
									<th className="pr-4 pb-2 font-semibold">Actions</th>
								</tr>
							</thead>
							<tbody>
								{providers.map((provider) => (
									<tr key={provider.id} className="border-t">
										<td className="py-2 pr-4">{provider.name}</td>
										<td className="py-2 pr-4 font-mono text-2xs">{provider.slug}</td>
										<td className="py-2 pr-4 font-mono text-2xs">{provider.status}</td>
										<td className="flex gap-2 py-2 pr-4">
											<button
												type="button"
												className="text-sm text-brand underline"
												onClick={() => setEditing(provider)}
											>
												Edit
											</button>
											<button
												type="button"
												className="text-sm text-brand underline"
												onClick={() => onToggle(provider.id, provider.status)}
											>
												{provider.status === "active" ? "Deactivate" : "Activate"}
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</section>
			<Dialog open={createOpen} title="New service provider" onClose={() => setCreateOpen(false)}>
				<CreateServiceProviderForm
					onClose={() => setCreateOpen(false)}
					onSaved={async () => {
						setCreateOpen(false);
						await refresh();
					}}
				/>
			</Dialog>
			<Dialog
				open={editing !== null}
				title="Edit service provider"
				onClose={() => setEditing(null)}
			>
				{editing && (
					<EditServiceProviderForm
						key={editing.id}
						provider={editing}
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

const inputClassName = "rounded-control border px-3 py-2 text-sm";

function CreateServiceProviderForm({
	onClose,
	onSaved,
}: {
	onClose: () => void;
	onSaved: () => Promise<void>;
}) {
	const [form, setForm] = useState({ email: "", name: "", phone: "", slug: "", website: "" });
	const [formError, setFormError] = useState<string | null>(null);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		try {
			await createSpFn({
				data: {
					email: form.email,
					name: form.name,
					phone: form.phone || null,
					slug: form.slug,
					website: form.website,
				},
			});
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
				className={inputClassName}
				placeholder="Name"
				value={form.name}
				onChange={(event) => setForm({ ...form, name: event.target.value })}
				required
			/>
			<input
				className={inputClassName}
				placeholder="Slug"
				value={form.slug}
				onChange={(event) => setForm({ ...form, slug: event.target.value })}
				required
			/>
			<input
				className={inputClassName}
				placeholder="Email"
				type="email"
				value={form.email}
				onChange={(event) => setForm({ ...form, email: event.target.value })}
				required
			/>
			<input
				className={inputClassName}
				placeholder="Website (https://…)"
				value={form.website}
				onChange={(event) => setForm({ ...form, website: event.target.value })}
				required
			/>
			<input
				className={inputClassName}
				placeholder="Phone (optional)"
				value={form.phone}
				onChange={(event) => setForm({ ...form, phone: event.target.value })}
			/>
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

function EditServiceProviderForm({
	onClose,
	onSaved,
	provider,
}: {
	onClose: () => void;
	onSaved: () => Promise<void>;
	provider: ServiceProviderRow;
}) {
	const [form, setForm] = useState({
		email: provider.email ?? "",
		name: provider.name,
		phone: provider.phone ?? "",
		slug: provider.slug,
		website: provider.website ?? "",
	});
	const [formError, setFormError] = useState<string | null>(null);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		try {
			await updateSpFn({
				data: {
					id: provider.id,
					patch: {
						email: form.email,
						name: form.name,
						phone: form.phone,
						slug: form.slug,
						website: form.website,
					},
				},
			});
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
			<input
				className={inputClassName}
				placeholder="Name"
				value={form.name}
				onChange={(event) => setForm({ ...form, name: event.target.value })}
				required
			/>
			<input
				className={inputClassName}
				placeholder="Slug"
				value={form.slug}
				onChange={(event) => setForm({ ...form, slug: event.target.value })}
				required
			/>
			<input
				className={inputClassName}
				placeholder="Email"
				type="email"
				value={form.email}
				onChange={(event) => setForm({ ...form, email: event.target.value })}
				required
			/>
			<input
				className={inputClassName}
				placeholder="Website (https://…)"
				value={form.website}
				onChange={(event) => setForm({ ...form, website: event.target.value })}
				required
			/>
			<input
				className={inputClassName}
				placeholder="Phone (optional)"
				value={form.phone}
				onChange={(event) => setForm({ ...form, phone: event.target.value })}
			/>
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
