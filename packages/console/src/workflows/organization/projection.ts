import { organizations } from "@aspen-os/platform/server/db-schemas";

import { managedOrganization } from "#/db-schemas";

/**
 * Shared projection of an organization: `name`, `slug`, `logo`, `metadata`,
 * and `createdAt` come from the better-auth `organization` row; lifecycle and
 * companion fields come from `managed_organization`. Every organization read
 * joins through this shape so the two tables stay consistent.
 */
export const organizationProjection = {
	branding: managedOrganization.branding,
	contractorId: managedOrganization.contractor_id,
	createdAt: organizations.createdAt,
	id: organizations.id,
	logo: organizations.logo,
	metadata: organizations.metadata,
	name: organizations.name,
	plan: managedOrganization.plan,
	signupAt: managedOrganization.signup_at,
	slug: organizations.slug,
	status: managedOrganization.status,
	suspendedAt: managedOrganization.suspended_at,
	suspendedReason: managedOrganization.suspended_reason,
	updatedAt: managedOrganization.updated_at,
} as const;
