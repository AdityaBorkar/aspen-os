import { eq } from "drizzle-orm";
import { z } from "zod";

import { managedOrganization } from "#/db-schemas";
import { IdSchema } from "#/types";
import { Workflow } from "#/utils/workflow";
import { fetchOrganization } from "#/workflows/organization/fetch";

export const unassignContractor = Workflow.name("organization.unassign-contractor")
	.input(z.object({ id: IdSchema }))
	.auth({ action: "update", resource: "organization" })
	.handler(async (input, ctx) => {
		const { id } = input;
		const current = await ctx.runWorkflow(fetchOrganization, { id });
		if (current.contractorId === null) {
			return current;
		}
		await ctx.step.run("unassign", async () => {
			await ctx.dbUnit.db
				.update(managedOrganization)
				.set({ contractor_id: null, updated_at: new Date() })
				.where(eq(managedOrganization.id, id));
		});
		const organization = await ctx.runWorkflow(
			fetchOrganization,
			{ id },
			{ stepName: "fetch-updated" },
		);
		await ctx.notify({
			action: "UPDATED",
			diffData: { contractorId: null },
			entityId: id,
			entityType: "ORGANIZATION",
			newData: organization,
			prevData: null,
		});
		return organization;
	});
