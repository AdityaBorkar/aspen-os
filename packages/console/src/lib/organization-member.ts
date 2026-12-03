export interface OrganizationMemberRow {
	createdAt: Date;
	email: string;
	id: string;
	name: string;
	role: string;
	userId: string;
}

export interface OrganizationMemberDto {
	createdAt: string;
	email: string;
	id: string;
	name: string;
	role: string;
	userId: string;
}

/**
 * Single mapper for organization members. `createdAt` is serialized to ISO here
 * so server-direct and HTTP callers observe the same shape.
 */
export function toOrganizationMemberDto(row: OrganizationMemberRow): OrganizationMemberDto {
	return {
		createdAt: row.createdAt.toISOString(),
		email: row.email,
		id: row.id,
		name: row.name,
		role: row.role,
		userId: row.userId,
	};
}
