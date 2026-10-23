import { organizations } from "@aspen-os/platform/server/db-schemas";

import { managedOrganization } from "#/db-schemas";

/**
 * Shared projection of a tenant/organization pair. `name`, `slug`, `logo`,
 * `metadata`, and `createdAt` come from the better-auth `organization` row;
 * the lifecycle/companion fields come from `managed_organization`. Every read
 * that surfaces a tenant should join through this shape so the two tables stay
 * consistent.
 */
export const tenantProjection = {
	branding: managedOrganization.branding,
	createdAt: organizations.createdAt,
	id: organizations.id,
	logo: organizations.logo,
	metadata: organizations.metadata,
	name: organizations.name,
	plan: managedOrganization.plan,
	serviceProviderId: managedOrganization.service_provider_id,
	signupAt: managedOrganization.signup_at,
	slug: organizations.slug,
	status: managedOrganization.status,
	suspendedAt: managedOrganization.suspended_at,
	suspendedReason: managedOrganization.suspended_reason,
	updatedAt: managedOrganization.updated_at,
} as const;
