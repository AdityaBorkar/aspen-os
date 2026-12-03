import { organizations } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { managedOrganization } from "#/db-schemas";
import { IdSchema } from "#/types";
import { Workflow } from "#/utils/workflow";
import { organizationProjection } from "#/workflows/organization/projection";

export const fetchOrganization = Workflow.name("organization.fetch")
	.input(z.object({ id: IdSchema }))
	.auth({ action: "read", resource: "organization" })
	.handler(async (input, ctx) => {
		const [row] = await ctx.dbUnit.db
			.select(organizationProjection)
			.from(organizations)
			.innerJoin(managedOrganization, eq(managedOrganization.id, organizations.id))
			.where(eq(organizations.id, input.id))
			.limit(1);
		if (!row) {
			throw new Error(`Organization with id "${input.id}" not found.`);
		}
		return row;
	});
