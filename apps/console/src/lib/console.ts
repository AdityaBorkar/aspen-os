import type { OrganizationMemberDto } from "@aspen-os/console";

import { getConsolePlatform } from "./platform";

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
	const platform = await getConsolePlatform();
	const rows = await platform.run("$global", () =>
		platform.console.users.list.run({ filters: { limit: 200, offset: 0 } }),
	);
	return serialize(rows);
}

export type UserRow = Awaited<ReturnType<typeof listUsers>>[number];

export async function createUser(input: { email: string; name: string; password: string }) {
	const platform = await getConsolePlatform();
	const result = await platform.run("$global", () =>
		platform.console.users.create.run({
			email: input.email,
			name: input.name,
			password: input.password,
		}),
	);
	return serialize(result);
}

export async function updateUser(id: string, patch: { name?: string }) {
	const platform = await getConsolePlatform();
	const result = await platform.run("$global", () =>
		platform.console.users.update.run({
			id,
			patch,
		}),
	);
	return serialize(result);
}

export async function deleteUser(id: string) {
	const platform = await getConsolePlatform();
	await platform.run("$global", () => platform.console.users.delete.run({ id }));
	return { removed: true };
}

export async function listOrganizations(filters?: {
	status?: "active" | "churned" | "onboarding" | "suspended";
	plan?: string;
	contractorId?: string;
	search?: string;
}) {
	const platform = await getConsolePlatform();
	const rows = await platform.run("$global", () =>
		platform.console.organizations.list.run({
			filters: { limit: 200, offset: 0, ...filters },
		}),
	);
	return serialize(rows);
}

export type OrganizationRow = Awaited<ReturnType<typeof listOrganizations>>[number];

export async function createOrganization(input: {
	name: string;
	slug: string;
	plan?: string | null;
	contractorId?: string | null;
	logo?: string | null;
	userId: string;
}) {
	const platform = await getConsolePlatform();
	const result = await platform.run("$global", () =>
		platform.console.organizations.create.run({
			contractorId: input.contractorId ?? null,
			logo: input.logo ?? null,
			name: input.name,
			plan: input.plan ?? null,
			slug: input.slug,
			userId: input.userId,
		}),
	);
	return serialize(result);
}

export async function updateOrganization(
	id: string,
	patch: {
		name?: string;
		slug?: string;
		logo?: string | null;
		plan?: string | null;
		contractorId?: string | null;
		status?: "onboarding" | "active" | "suspended" | "churned";
		suspendedReason?: string | null;
	},
) {
	const platform = await getConsolePlatform();
	const result = await platform.run("$global", () =>
		platform.console.organizations.update.run({ id, patch }),
	);
	return serialize(result);
}

export async function deleteOrganization(id: string) {
	const platform = await getConsolePlatform();
	await platform.run("$global", () => platform.console.organizations.delete.run({ id }));
	return { removed: true };
}

export async function addOrganizationContractor(id: string, contractorId: string) {
	const platform = await getConsolePlatform();
	const result = await platform.run("$global", () =>
		platform.console.organizations.addContractor.run({ contractorId, id }),
	);
	return serialize(result);
}

export async function removeOrganizationContractor(id: string) {
	const platform = await getConsolePlatform();
	const result = await platform.run("$global", () =>
		platform.console.organizations.removeContractor.run({ id }),
	);
	return serialize(result);
}

export async function listContractors(limit = 200) {
	const platform = await getConsolePlatform();
	const rows = await platform.run("$global", () =>
		platform.console.contractors.list.run({ filters: { limit, offset: 0 } }),
	);
	return serialize(rows);
}

export type ContractorRow = Awaited<ReturnType<typeof listContractors>>[number];

export async function createContractor(input: {
	name: string;
	email?: string | null;
	company?: string | null;
	phone?: string | null;
	notes?: string | null;
}) {
	const platform = await getConsolePlatform();
	const result = await platform.run("$global", () =>
		platform.console.contractors.create.run(input),
	);
	return serialize(result);
}

export async function updateContractor(
	id: string,
	patch: {
		name?: string;
		email?: string | null;
		company?: string | null;
		phone?: string | null;
		notes?: string | null;
	},
) {
	const platform = await getConsolePlatform();
	const result = await platform.run("$global", () =>
		platform.console.contractors.update.run({ id, patch }),
	);
	return serialize(result);
}

export async function deleteContractor(id: string) {
	const platform = await getConsolePlatform();
	await platform.run("$global", () => platform.console.contractors.delete.run({ id }));
	return { removed: true };
}

export async function listOrganizationMembers(
	organizationId: string,
): Promise<OrganizationMemberDto[]> {
	const platform = await getConsolePlatform();
	const rows = await platform.run("$global", () =>
		platform.console.organizations.members.list.run({
			filters: { limit: 200, offset: 0, organizationId },
		}),
	);
	return serialize(rows);
}

export type OrganizationMemberRow = OrganizationMemberDto;

export async function addOrganizationMember(input: {
	organizationId: string;
	userId?: string;
	email?: string;
	name?: string;
	password?: string;
	role: "admin" | "member";
}): Promise<OrganizationMemberDto> {
	const platform = await getConsolePlatform();
	const result = await platform.run("$global", () =>
		platform.console.organizations.members.add.run(input),
	);
	return serialize(result);
}

export async function updateOrganizationMember(
	organizationId: string,
	userId: string,
	role: "admin" | "member",
): Promise<OrganizationMemberDto> {
	const platform = await getConsolePlatform();
	const result = await platform.run("$global", () =>
		platform.console.organizations.members.update.run({ organizationId, role, userId }),
	);
	return serialize(result);
}

export async function removeOrganizationMember(organizationId: string, userId: string) {
	const platform = await getConsolePlatform();
	await platform.run("$global", () =>
		platform.console.organizations.members.remove.run({ organizationId, userId }),
	);
	return { removed: true };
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
	const platform = await getConsolePlatform();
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
