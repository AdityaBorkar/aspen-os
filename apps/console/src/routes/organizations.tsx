import { createFileRoute, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";

import type { OrganizationRow } from "../lib/console";
import { Dialog } from "../lib/dialog";

const fetchOrganizations = createServerFn({ method: "GET" }).handler(async () => {
	const { listOrganizations } = await import("../lib/console");
	return listOrganizations();
});

const updateOrgFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => data as { id: string; patch: { name?: string; slug?: string } })
	.handler(async ({ data }) => {
		const { updateOrganization } = await import("../lib/console");
		return updateOrganization(data.id, data.patch);
	});

export const Route = createFileRoute("/organizations")({
	component: OrganizationsPage,
	loader: () => fetchOrganizations(),
});

function OrganizationsPage() {
	const router = useRouter();
	const organizations = Route.useLoaderData();
	const [editing, setEditing] = useState<OrganizationRow | null>(null);
	const [error, setError] = useState<string | null>(null);

	return (
		<div>
			<h1 className="text-display-sm font-semibold tracking-tight">Organizations</h1>
			<p className="mt-2 max-w-prose text-sm text-muted-foreground">
				Managed organizations are created by tenant onboarding, so this page supports listing and
				editing only.
			</p>
			{error && (
				<p className="mt-4 rounded-control border border-danger px-3 py-2 text-sm text-danger">
					{error}
				</p>
			)}
			<section className="mt-4 rounded-card border bg-card p-5">
				<h2 className="font-semibold">Records ({organizations.length})</h2>
				{organizations.length === 0 ? (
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
								{organizations.map((org) => (
									<tr key={org.id} className="border-t">
										<td className="py-2 pr-4">{org.name}</td>
										<td className="py-2 pr-4 font-mono text-2xs">{org.slug}</td>
										<td className="py-2 pr-4 font-mono text-2xs">{org.status}</td>
										<td className="py-2 pr-4">
											<button
												type="button"
												className="text-sm text-brand underline"
												onClick={() => {
													setError(null);
													setEditing(org);
												}}
											>
												Edit
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</section>
			<Dialog open={editing !== null} title="Edit organization" onClose={() => setEditing(null)}>
				{editing && (
					<EditOrganizationForm
						key={editing.id}
						organization={editing}
						onClose={() => setEditing(null)}
						onSaved={async () => {
							setEditing(null);
							await router.invalidate();
						}}
					/>
				)}
			</Dialog>
		</div>
	);
}

function EditOrganizationForm({
	onClose,
	onSaved,
	organization,
}: {
	onClose: () => void;
	onSaved: () => Promise<void>;
	organization: OrganizationRow;
}) {
	const [name, setName] = useState(organization.name);
	const [slug, setSlug] = useState(organization.slug);
	const [formError, setFormError] = useState<string | null>(null);

	async function onSubmit(event: React.FormEvent) {
		event.preventDefault();
		setFormError(null);
		try {
			await updateOrgFn({ data: { id: organization.id, patch: { name, slug } } });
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
				className="rounded-control border px-3 py-2 text-sm"
				placeholder="Name"
				value={name}
				onChange={(event) => setName(event.target.value)}
				required
			/>
			<input
				className="rounded-control border px-3 py-2 text-sm"
				placeholder="Slug"
				value={slug}
				onChange={(event) => setSlug(event.target.value)}
				required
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
