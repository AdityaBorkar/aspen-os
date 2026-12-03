import { eq } from "drizzle-orm";
import { z } from "zod";

import { managedOrganization } from "#/db-schemas";
import { IdSchema } from "#/types";
import { requireContractorUser } from "#/utils/require-contractor-user";
import { Workflow } from "#/utils/workflow";
import { fetchOrganization } from "#/workflows/organization/fetch";

export const assignContractor = Workflow.name("organization.assign-contractor")
	.input(
		z.object({
			contractorId: IdSchema,
			id: IdSchema,
		}),
	)
	.auth({ action: "update", resource: "organization" })
	.handler(async (input, ctx) => {
		const { id, contractorId } = input;
		await ctx.runWorkflow(fetchOrganization, { id });
		await requireContractorUser(ctx, contractorId);
		await ctx.step.run("assign", async () => {
			const [updated] = await ctx.dbUnit.db
				.update(managedOrganization)
				.set({ contractor_id: contractorId, updated_at: new Date() })
				.where(eq(managedOrganization.id, id))
				.returning();
			if (!updated) {
				throw new Error(`Organization with id "${id}" not found.`);
			}
		});
		const organization = await ctx.runWorkflow(
			fetchOrganization,
			{ id },
			{ stepName: "fetch-updated" },
		);
		await ctx.notify({
			action: "UPDATED",
			diffData: { contractorId },
			entityId: id,
			entityType: "ORGANIZATION",
			newData: organization,
			prevData: null,
		});
		return organization;
	});
