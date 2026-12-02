import { getPlatform } from "./platform";

function serialize<T>(value: T): T {
	if (value instanceof Date) {
		return value.toISOString() as unknown as T;
	}
	if (Array.isArray(value)) {
		return value.map((item) => serialize(item)) as unknown as T;
	}
	if (value !== null && typeof value === "object") {
		return Object.fromEntries(
			Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, serialize(item)]),
		) as unknown as T;
	}
	return value;
}

export async function listUsers() {
	const platform = await getPlatform();
	const rows = await platform.run("$global", () =>
		platform.console.users.list.run({ filters: { limit: 200, offset: 0 } }),
	);
	return serialize(rows);
}

export type UserRow = Awaited<ReturnType<typeof listUsers>>[number];

export async function createUser(input: {
	email: string;
	name: string;
	password: string;
	role: string;
	spId?: string | null;
}) {
	const platform = await getPlatform();
	const result = await platform.run("$global", () =>
		platform.console.users.create.run({
			email: input.email,
			name: input.name,
			password: input.password,
			role: input.role as "platform_admin" | "sp_user" | "tenant_admin" | "tenant_user",
			spId: input.spId ?? null,
		}),
	);
	return serialize(result);
}

export async function updateUser(
	id: string,
	patch: { name?: string; role?: string; spId?: string | null },
) {
	const platform = await getPlatform();
	const result = await platform.run("$global", () =>
		platform.console.users.update.run({
			id,
			patch: {
				...(patch.name !== undefined ? { name: patch.name } : {}),
				...(patch.role !== undefined
					? {
							role: patch.role as "platform_admin" | "sp_user" | "tenant_admin" | "tenant_user",
						}
					: {}),
				...(patch.spId !== undefined ? { spId: patch.spId } : {}),
			},
		}),
	);
	return serialize(result);
}

export async function deleteUser(id: string) {
	const platform = await getPlatform();
	await platform.run("$global", () => platform.console.users.delete.run({ id }));
	return { removed: true };
}

export async function listServiceProviders() {
	const platform = await getPlatform();
	const rows = await platform.run("$global", () =>
		platform.console.serviceProviders.list.run({ filters: { limit: 200, offset: 0 } }),
	);
	return serialize(rows);
}

export type ServiceProviderRow = Awaited<ReturnType<typeof listServiceProviders>>[number];

export async function createServiceProvider(input: {
	name: string;
	slug: string;
	email: string;
	website: string;
	phone?: string | null;
	description?: string | null;
	address?: string | null;
}) {
	const platform = await getPlatform();
	const result = await platform.run("$global", () =>
		platform.console.serviceProviders.create.run({
			address: input.address ?? null,
			description: input.description ?? null,
			email: input.email,
			name: input.name,
			phone: input.phone ?? null,
			slug: input.slug,
			website: input.website,
		}),
	);
	return serialize(result);
}

export async function updateServiceProvider(
	id: string,
	patch: { name?: string; slug?: string; email?: string; phone?: string; website?: string },
) {
	const platform = await getPlatform();
	const result = await platform.run("$global", () =>
		platform.console.serviceProviders.update.run({ id, patch }),
	);
	return serialize(result);
}

export async function setServiceProviderActive(id: string, active: boolean) {
	const platform = await getPlatform();
	await platform.run("$global", () =>
		active
			? platform.console.serviceProviders.activate.run({ id })
			: platform.console.serviceProviders.deactivate.run({ id }),
	);
	return { id, status: active ? "active" : "inactive" };
}

export async function listOrganizations() {
	const platform = await getPlatform();
	const rows = await platform.run("$global", () =>
		platform.console.organizations.list.run({ filters: { limit: 200, offset: 0 } }),
	);
	return serialize(rows);
}

export type OrganizationRow = Awaited<ReturnType<typeof listOrganizations>>[number];

export async function updateOrganization(id: string, patch: { name?: string; slug?: string }) {
	const platform = await getPlatform();
	const result = await platform.run("$global", () =>
		platform.console.organizations.update.run({ id, patch }),
	);
	return serialize(result);
}

export interface AuditLogFilter {
	action?: string;
	actorId?: string;
	crudAction?: string;
	entityId?: string;
	entityType?: string;
	limit?: number;
}

export async function listAuditLogs(filter: AuditLogFilter = {}) {
	const platform = await getPlatform();
	const rows = await platform.run("$global", () =>
		platform.audit.query({
			...(filter.action ? { action: filter.action } : {}),
			...(filter.actorId ? { actorId: filter.actorId } : {}),
			...(filter.crudAction
				? { crudAction: filter.crudAction as "create" | "update" | "delete" }
				: {}),
			...(filter.entityId ? { entityId: filter.entityId } : {}),
			...(filter.entityType ? { entityType: filter.entityType } : {}),
			limit: filter.limit ?? 200,
		}),
	);
	// serialize() crosses the server/client boundary as JSON, so `performed_at`
	// arrives as an ISO string; normalize the type to match the runtime shape.
	return serialize(rows).map((row) =>
		Object.assign(row, { performed_at: new Date(row.performed_at).toISOString() }),
	);
}

export type AuditLogRow = Awaited<ReturnType<typeof listAuditLogs>>[number];
