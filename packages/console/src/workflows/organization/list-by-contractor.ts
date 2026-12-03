import { organizations } from "@aspen-os/platform/server/db-schemas";
import { asc, eq } from "drizzle-orm";
import { z } from "zod";

import { managedOrganization } from "#/db-schemas";
import { IdSchema, LimitSchema, OffsetSchema } from "#/types";
import { requireContractorUser } from "#/utils/require-contractor-user";
import { Workflow } from "#/utils/workflow";
import { organizationProjection } from "#/workflows/organization/projection";

/**
 * Organizations assigned to a contractor user. It checks `organization:read`.
 */
export const listOrganizationsByContractor = Workflow.name("organization.list-by-contractor")
	.input(
		z.object({
			contractorId: IdSchema,
			limit: LimitSchema,
			offset: OffsetSchema,
		}),
	)
	.auth({ action: "read", resource: "organization" })
	.handler(async (input, ctx) => {
		const { contractorId } = input;
		await requireContractorUser(ctx, contractorId);
		return ctx.step.run("query", async () =>
			ctx.dbUnit.db
				.select(organizationProjection)
				.from(managedOrganization)
				.innerJoin(organizations, eq(organizations.id, managedOrganization.id))
				.where(eq(managedOrganization.contractor_id, contractorId))
				.orderBy(asc(managedOrganization.id))
				.limit(input.limit ?? 50)
				.offset(input.offset ?? 0),
		);
	});
