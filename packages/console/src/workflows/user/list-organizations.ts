import { members, organizations } from "@aspen-os/platform/server/db-schemas";
import { asc, eq } from "drizzle-orm";

import { ListUserOrganizationsSchema } from "#/schemas/tenant-member";
import { Workflow } from "#/utils/workflow";

/**
 * Organizations a user belongs to, for the authenticated organization picker.
 * Scoped by `userId` from the session; no headers required.
 */
export const listUserOrganizations = Workflow.name("user.list-organizations")
	.input(ListUserOrganizationsSchema)
	.auth({ action: "read", resource: "organization" })
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () =>
			ctx.dbUnit.db
				.select({
					id: organizations.id,
					logo: organizations.logo,
					name: organizations.name,
					slug: organizations.slug,
				})
				.from(members)
				.innerJoin(organizations, eq(members.organizationId, organizations.id))
				.where(eq(members.userId, input.userId))
				.orderBy(asc(organizations.name))
				.limit(input.limit ?? 50)
				.offset(input.offset ?? 0),
		),
	);
