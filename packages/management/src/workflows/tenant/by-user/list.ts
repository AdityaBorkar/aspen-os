import { Workflow } from "@aspen-os/platform/server";
import { members, organizations } from "@aspen-os/platform/server/db-schemas";
import { asc, eq } from "drizzle-orm";

import { TenantsByUserListInputSchema } from "#/schemas/tenant-member";

/**
 * Branding list of workspaces a user belongs to, for the
 * authenticated organization picker. Scoped by `userId` from
 * the session; no headers required.
 */
export const listTenantsByUser = Workflow.name("tenant.list-by-user")
	.input(TenantsByUserListInputSchema)
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () =>
			ctx.db
				.select({
					id: organizations.id,
					logo: organizations.logo,
					name: organizations.name,
					slug: organizations.slug,
				})
				.from(members)
				.innerJoin(organizations, eq(members.organizationId, organizations.id))
				.where(eq(members.userId, input.userId))
				.orderBy(asc(organizations.name)),
		),
	);
